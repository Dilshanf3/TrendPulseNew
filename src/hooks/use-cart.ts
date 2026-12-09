import { create } from "zustand";
import type { CartItemData } from "@/types";

/**
 * Client-side bag: the drawer's open state plus a cache of the bag's contents.
 *
 * - Signed-in shoppers: the bag lives on the server (/api/cart).
 * - Signed-out shoppers: the bag lives in this browser (localStorage) as product/option/quantity
 *   lines; prices, names and stock are always looked up on the server (/api/cart/resolve).
 * When a guest signs in, their browser bag is moved into their account.
 */

export type GuestLine = { productId: string; variantId: string | null; quantity: number };

const GUEST_BAG_KEY = "tp-guest-bag";
const MAX_QTY = 20;

const lineId = (productId: string, variantId: string | null) => `${productId}:${variantId ?? "-"}`;

function readGuestBag(): GuestLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(GUEST_BAG_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeGuestBag(lines: GuestLine[]) {
  try {
    if (lines.length) localStorage.setItem(GUEST_BAG_KEY, JSON.stringify(lines));
    else localStorage.removeItem(GUEST_BAG_KEY);
  } catch {
    // storage unavailable (private mode) — the bag just won't survive a reload
  }
}

async function resolveGuestBag(lines: GuestLine[]): Promise<CartItemData[]> {
  if (lines.length === 0) return [];
  const res = await fetch("/api/cart/resolve", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: lines }),
  });
  return res.ok ? ((await res.json()).items ?? []) : [];
}

type CartState = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;

  items: CartItemData[];
  itemCount: number;
  subtotal: number;
  status: "idle" | "loading" | "ready";
  /** "guest" until the server says the shopper is signed in. */
  mode: "guest" | "user";
  pendingItemId: string | null;

  load: () => Promise<void>;
  addItem: (input: GuestLine) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  /** The guest bag as sent to checkout. */
  guestLines: () => GuestLine[];
  /** Empties the bag after an order has been placed. */
  clear: () => void;
};

function totals(items: CartItemData[]) {
  return {
    itemCount: items.reduce((n, i) => n + i.quantity, 0),
    subtotal: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  };
}

export const useCart = create<CartState>((set, get) => {
  async function setGuestLines(lines: GuestLine[]) {
    const items = await resolveGuestBag(lines);
    // Drop lines for products that are no longer available.
    const valid = new Set(items.map((i) => i.id));
    writeGuestBag(lines.filter((l) => valid.has(lineId(l.productId, l.variantId))));
    set({ items, ...totals(items) });
    return items;
  }

  async function withPending(itemId: string, fn: () => Promise<unknown>) {
    set({ pendingItemId: itemId });
    try {
      await fn();
    } finally {
      set({ pendingItemId: null });
    }
  }

  return {
    isOpen: false,
    setOpen: (isOpen) => {
      set({ isOpen });
      if (isOpen) void get().load();
    },

    items: [],
    itemCount: 0,
    subtotal: 0,
    status: "idle",
    mode: "guest",
    pendingItemId: null,

    load: async () => {
      // Only show a loading state the first time; later refreshes update in place.
      if (get().status === "idle") set({ status: "loading" });
      try {
        const res = await fetch("/api/cart");
        const data = res.ok ? await res.json() : { items: [], signedIn: false };

        if (!data.signedIn) {
          set({ mode: "guest" });
          await setGuestLines(readGuestBag());
          return;
        }

        // Signed in: move anything left in the browser bag into the account, once.
        const pending = readGuestBag();
        if (pending.length) {
          writeGuestBag([]);
          for (const line of pending) {
            await fetch("/api/cart/items", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(line),
            }).catch(() => undefined);
          }
          const again = await fetch("/api/cart");
          if (again.ok) Object.assign(data, await again.json());
        }

        const items: CartItemData[] = data.items ?? [];
        set({ mode: "user", items, ...totals(items) });
      } finally {
        set({ status: "ready" });
      }
    },

    addItem: async (input) => {
      if (get().mode === "user") {
        const res = await fetch("/api/cart/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        if (res.status !== 401) {
          if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error ?? "Could not add to bag");
          }
          return get().load();
        }
        set({ mode: "guest" }); // session expired — fall back to a guest bag
      }

      const lines = readGuestBag();
      const id = lineId(input.productId, input.variantId);
      const existing = lines.find((l) => lineId(l.productId, l.variantId) === id);
      const quantity = Math.min(MAX_QTY, (existing?.quantity ?? 0) + input.quantity);
      const next = existing
        ? lines.map((l) => (l === existing ? { ...l, quantity } : l))
        : [...lines, { ...input, quantity }];

      const items = await resolveGuestBag(next);
      const added = items.find((i) => i.id === id);
      if (!added) throw new Error("This item is no longer available");
      if (added.quantity > added.stock) throw new Error("Not enough stock available");
      writeGuestBag(next);
      set({ items, ...totals(items) });
    },

    updateQuantity: async (itemId, quantity) => {
      if (quantity < 1) return get().removeItem(itemId);
      if (get().mode === "user") {
        return withPending(itemId, async () => {
          await fetch(`/api/cart/items/${itemId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity }),
          });
          await get().load();
        });
      }
      const item = get().items.find((i) => i.id === itemId);
      const capped = Math.min(quantity, MAX_QTY, item?.stock ?? MAX_QTY);
      return withPending(itemId, () =>
        setGuestLines(readGuestBag().map((l) => (lineId(l.productId, l.variantId) === itemId ? { ...l, quantity: capped } : l)))
      );
    },

    removeItem: async (itemId) => {
      if (get().mode === "user") {
        return withPending(itemId, async () => {
          await fetch(`/api/cart/items/${itemId}`, { method: "DELETE" });
          await get().load();
        });
      }
      return withPending(itemId, () =>
        setGuestLines(readGuestBag().filter((l) => lineId(l.productId, l.variantId) !== itemId))
      );
    },

    guestLines: () => readGuestBag(),

    clear: () => {
      writeGuestBag([]);
      set({ items: [], itemCount: 0, subtotal: 0 });
    },
  };
});
