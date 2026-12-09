# Deploying TrendPulse (trendpulse.lk)

This guide sets up a production deployment of the TrendPulse store on Vercel with a
PostgreSQL database, using the catalogue data in `prisma/data/catalog.sql`.

> **Never commit secrets.** Database URLs, passwords and API keys go into Vercel's
> Environment Variables (or a local `.env*` file, which git ignores) — not into this repo.

---

## What's in the repo

| Path | What it is |
|---|---|
| `prisma/migrations/` | The database schema. Applied with `npx prisma migrate deploy`. |
| `prisma/data/catalog.sql` | Catalogue data exported from production: categories, products, photos, sizes/colours/stock, coupons. **No users, passwords, orders or customer details.** Safe to import more than once. |
| `public/images/products/` | Every product photo the catalogue refers to. |
| `prisma/seed.ts` | Creates the category tree, the first admin account (from env vars) and the `WELCOME10` coupon. Never overwrites data. |

---

## 1. Environment variables

Set these in **Vercel → Project → Settings → Environment Variables** (Production).

| Name | Required | Example / notes |
|---|---|---|
| `DATABASE_URL` | ✅ | `postgresql://user:password@host/db?sslmode=require` (Neon: use the **pooled** connection string) |
| `AUTH_SECRET` | ✅ | Random secret for sign-in sessions. Generate: `npx auth secret` or `openssl rand -base64 32` |
| `NEXTAUTH_URL` | ✅ | `https://trendpulse.lk` (the final public address, no trailing slash) |
| `NEXT_PUBLIC_APP_URL` | ✅ | `https://trendpulse.lk` |
| `BLOB_READ_WRITE_TOKEN` | ✅ | Storage for photos uploaded from the admin portal. Created automatically when you add a **Vercel Blob** store to the project (Storage → Create → Blob, access **public**). |
| `NEXT_PUBLIC_STORE_PHONE` | recommended | `+94772918753` — shown in the footer, product pages and checkout (call/WhatsApp links) |
| `OWNER_WHATSAPP_PHONE` | optional | `+94772918753` — receives a WhatsApp message for every new order |
| `CALLMEBOT_APIKEY` | optional | Key for the order alerts above (see step 6) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | optional | Only if "Sign in with Google" is enabled |

`NEXT_PUBLIC_*` values are built into the site, so **redeploy after changing them**.

---

## 2. Create the database schema

From a machine with this repo checked out and dependencies installed (`npm ci`):

```bash
# Use the DIRECT (non-pooled) connection string for migrations if your provider offers one.
DATABASE_URL="postgresql://…" npx prisma migrate deploy
```

## 3. Import the catalogue

```bash
psql "postgresql://…" -v ON_ERROR_STOP=1 -f prisma/data/catalog.sql
```

No `psql`? Use Docker: `docker run --rm -i postgres:18-alpine psql "postgresql://…" -v ON_ERROR_STOP=1 < prisma/data/catalog.sql`,
or paste the file into your database provider's SQL editor (e.g. Neon → SQL Editor).

Expected result: 29 categories, 8 products (6 published, 2 hidden as Draft), 21 photos, 32 size/colour options, 1 coupon.
Running it again changes nothing.

## 4. Create the admin account

```bash
DATABASE_URL="postgresql://…" \
SEED_ADMIN_EMAIL="owner@trendpulse.lk" \
SEED_ADMIN_PASSWORD="use-a-long-unique-password" \
npm run db:seed
```

- The password must be at least 12 characters. Store it in a password manager.
- Don't put these values in any file — pass them on the command line as shown.
- The seed never changes an existing admin's password or deletes anything, so it is safe to re-run.

## 5. Deploy and connect trendpulse.lk

1. Deploy: connect the GitHub repo in Vercel (recommended — every push to `main` deploys) or run `vercel deploy --prod`.
2. **Vercel → Project → Settings → Domains → Add** `trendpulse.lk` (and `www.trendpulse.lk`, redirecting to one of them).
3. At the domain registrar, add the DNS records Vercel shows — typically:

   | Type | Name | Value |
   |---|---|---|
   | `A` | `@` | `76.76.21.21` |
   | `CNAME` | `www` | `cname.vercel-dns.com` |

   Remove any old `A`/`CNAME` records for `@` or `www`. HTTPS is issued automatically once DNS resolves.
4. Make sure `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL` are `https://trendpulse.lk`, then **redeploy**.

## 6. Optional: WhatsApp alerts for new orders

On the phone that should receive alerts (`OWNER_WHATSAPP_PHONE`):

1. Open <https://www.callmebot.com/blog/free-api-whatsapp-messages/> and save the WhatsApp number shown there.
2. Send it: `I allow callmebot to send me messages`.
3. Put the API key it replies with into `CALLMEBOT_APIKEY` and redeploy.

Without the key, orders still work — the alert is simply skipped.

---

## 7. Go-live checklist

- [ ] `https://trendpulse.lk` loads with a valid padlock (HTTPS).
- [ ] Home page shows the products; Women / Beauty menus work.
- [ ] A product page opens and a size can be added to the bag **without signing in**.
- [ ] Checkout accepts a Sri Lankan mobile number and shows the order confirmation.
- [ ] `https://trendpulse.lk/admin` → sign in with the admin from step 4 → the test order appears under **Orders**.
- [ ] Admin → Products → **Add product**: a photo uploads (confirms `BLOB_READ_WRITE_TOKEN`).
- [ ] Delete/cancel the test order afterwards.

---

## Refreshing the catalogue export

`prisma/data/catalog.sql` is a snapshot. To export the current catalogue again (data only, catalogue tables only —
**never** users or orders), with a `pg_dump` that matches the server version:

```bash
pg_dump "postgresql://…direct-connection…" --data-only --column-inserts --on-conflict-do-nothing \
  --no-owner --no-privileges \
  -t '"Category"' -t '"Brand"' -t '"Tag"' -t '"Product"' -t '"ProductTag"' \
  -t '"ProductImage"' -t '"ProductVariant"' -t '"Coupon"' -t '"Banner"' \
  > prisma/data/catalog.sql
```

Then make it import-safe: put top-level categories (`parentId` NULL) first, and remove any `\restrict` /
`\unrestrict` lines and `SET transaction_timeout` (they break older `psql` versions and SQL editors).
Photos uploaded through the admin portal live in Vercel Blob; copy any you want in the repo into
`public/images/products/` and update their URLs in the export.
