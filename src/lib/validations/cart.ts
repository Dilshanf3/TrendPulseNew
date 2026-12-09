import { z } from "zod";

export const addToCartSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional().nullable(),
  quantity: z.coerce.number().int().min(1).max(20).default(1),
});

export const updateCartItemSchema = z.object({
  quantity: z.coerce.number().int().min(1).max(20),
});

/** A bag line sent by a signed-out shopper (their bag lives in the browser). */
export const guestCartLineSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1).nullable(),
  quantity: z.coerce.number().int().min(1).max(20),
});

export type GuestCartLine = z.infer<typeof guestCartLineSchema>;

/** Sri Lankan numbers: 0XXXXXXXXX or +94XXXXXXXXX (spaces and dashes ignored). */
const sriLankanPhone = z
  .string()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .refine((v) => /^(?:\+94|0)\d{9}$/.test(v), "Enter a valid phone number, e.g. 077 123 4567");

export const checkoutSchema = z.object({
  guestEmail: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  fullName: z.string().trim().min(2, "Enter your full name"),
  phone: sriLankanPhone,
  line1: z.string().trim().min(2, "Enter your address"),
  line2: z.string().optional(),
  city: z.string().trim().min(1, "Enter your city"),
  state: z.string().trim().min(1, "Enter your province"),
  postalCode: z.string().trim().optional().default(""),
  country: z.string().default("Sri Lanka"),
  shippingMethod: z.enum(["Standard", "Express"]).default("Standard"),
  paymentMethod: z.enum(["COD", "CARD"]).default("COD"),
  couponCode: z.string().optional(),
  notes: z.string().optional(),
  /** Only used for signed-out shoppers; signed-in shoppers check out their saved bag. */
  items: z.array(guestCartLineSchema).max(50).optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
