--
-- TrendPulse catalogue data (categories, products, photos, sizes/colours/stock, coupons).
-- Exported from production with pg_dump (data only). Contains NO users, passwords, orders or
-- customer details. Safe to import more than once: existing rows are skipped (ON CONFLICT DO NOTHING).
--
-- Import into a database that already has the schema (npx prisma migrate deploy):
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f prisma/data/catalog.sql
-- See DEPLOYMENT.md for the full steps.
--
BEGIN;
--
-- PostgreSQL database dump
--


-- Dumped from database version 18.7 (1a43115)
-- Dumped by pg_dump version 18.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: Banner; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Brand; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Category; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rbdl0002hymoflg4428e', 'Women', 'women', 'Shop the latest women collection at TrendPulse.', NULL, true, 0, NULL, '2026-09-19 09:29:21.753', '2026-10-16 10:59:23.67') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rzjs0013hymo3pcnuu0n', 'Beauty', 'beauty', 'Shop the latest beauty collection at TrendPulse.', NULL, true, 1, NULL, '2026-09-19 09:29:53.08', '2026-10-16 10:59:24.717') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rltj000jhymole6ysxlh', 'Men', 'men', 'Shop the latest men collection at TrendPulse.', NULL, true, 2, NULL, '2026-09-19 09:29:35.287', '2026-10-16 10:59:25.492') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rv57000whymo83msn1d8', 'Kids', 'kids', 'Shop the latest kids collection at TrendPulse.', NULL, true, 3, NULL, '2026-09-19 09:29:47.371', '2026-10-16 10:59:26.267') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s4pk001chymoz1vz66tf', 'Home', 'home', 'Shop the latest home collection at TrendPulse.', NULL, true, 4, NULL, '2026-09-19 09:29:59.769', '2026-10-16 10:59:27.141') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s8ts001jhymo67slkad6', 'Electronics', 'electronics', 'Shop the latest electronics collection at TrendPulse.', NULL, true, 5, NULL, '2026-09-19 09:30:05.105', '2026-10-16 10:59:27.918') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rd250004hymogh5dtfzm', 'Dresses', 'dresses', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:23.929', '2026-09-19 09:29:23.929') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86ree40006hymo0gqxpbzg', 'Tops', 'tops', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:25.66', '2026-09-19 09:29:25.66') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rff40008hymo6wqu5of5', 'T-Shirts', 't-shirts', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:26.992', '2026-09-19 09:29:26.992') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rgg6000ahymoiev9gqkd', 'Blouses', 'blouses', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:28.326', '2026-09-19 09:29:28.326') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rhha000chymoshs8bq7m', 'Jeans', 'jeans', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:29.663', '2026-09-19 09:29:29.663') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86riie000ehymod9d7wxp6', 'Pants', 'pants', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:30.999', '2026-09-19 09:29:30.999') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rjjg000ghymors33vqz6', 'Skirts', 'skirts', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:32.332', '2026-09-19 09:29:32.332') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rksj000ihymobtxu0z9h', 'Activewear', 'activewear', NULL, NULL, true, 0, 'cmu86rbdl0002hymoflg4428e', '2026-09-19 09:29:33.667', '2026-09-19 09:29:33.667') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rmun000lhymoxf7p5y6x', 'Shirts', 'shirts', NULL, NULL, true, 0, 'cmu86rltj000jhymole6ysxlh', '2026-09-19 09:29:36.623', '2026-09-19 09:29:36.623') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rt31000thymo3zr7omut', 'Shorts', 'shorts', NULL, NULL, true, 0, 'cmu86rltj000jhymole6ysxlh', '2026-09-19 09:29:44.701', '2026-09-19 09:29:44.701') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rw68000yhymovpxxtqoj', 'Girls Clothing', 'girls-clothing', NULL, NULL, true, 0, 'cmu86rv57000whymo83msn1d8', '2026-09-19 09:29:48.705', '2026-09-19 09:29:48.705') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86rxes0010hymog1f1dgmd', 'Boys Clothing', 'boys-clothing', NULL, NULL, true, 0, 'cmu86rv57000whymo83msn1d8', '2026-09-19 09:29:50.042', '2026-09-19 09:29:50.042') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86ryfq0012hymo833kffy4', 'Kids Shoes', 'kids-shoes', NULL, NULL, true, 0, 'cmu86rv57000whymo83msn1d8', '2026-09-19 09:29:51.639', '2026-09-19 09:29:51.639') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s0kx0015hymo2kv08mwm', 'Skincare', 'skincare', NULL, NULL, true, 0, 'cmu86rzjs0013hymo3pcnuu0n', '2026-09-19 09:29:54.417', '2026-09-19 09:29:54.417') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s1m10017hymombvvues5', 'Makeup', 'makeup', NULL, NULL, true, 0, 'cmu86rzjs0013hymo3pcnuu0n', '2026-09-19 09:29:55.753', '2026-09-19 09:29:55.753') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s2n50019hymolbpp7xvh', 'Haircare', 'haircare', NULL, NULL, true, 0, 'cmu86rzjs0013hymo3pcnuu0n', '2026-09-19 09:29:57.089', '2026-09-19 09:29:57.089') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s3oa001bhymoa9q2lldg', 'Fragrance', 'fragrance', NULL, NULL, true, 0, 'cmu86rzjs0013hymo3pcnuu0n', '2026-09-19 09:29:58.426', '2026-09-19 09:29:58.426') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s5qm001ehymo6yehr33b', 'Bedding', 'bedding', NULL, NULL, true, 0, 'cmu86s4pk001chymoz1vz66tf', '2026-09-19 09:30:01.102', '2026-09-19 09:30:01.102') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s6rp001ghymocnyoksmm', 'Decor', 'decor', NULL, NULL, true, 0, 'cmu86s4pk001chymoz1vz66tf', '2026-09-19 09:30:02.437', '2026-09-19 09:30:02.437') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86s7sq001ihymoyt350iuq', 'Kitchen', 'kitchen', NULL, NULL, true, 0, 'cmu86s4pk001chymoz1vz66tf', '2026-09-19 09:30:03.771', '2026-09-19 09:30:03.771') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86sa27001lhymonwm48mv7', 'Audio', 'audio', NULL, NULL, true, 0, 'cmu86s8ts001jhymo67slkad6', '2026-09-19 09:30:06.437', '2026-09-19 09:30:06.437') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86sb39001nhymopsvo53lg', 'Accessories', 'accessories', NULL, NULL, true, 0, 'cmu86s8ts001jhymo67slkad6', '2026-09-19 09:30:08.037', '2026-09-19 09:30:08.037') ON CONFLICT DO NOTHING;
INSERT INTO public."Category" (id, name, slug, description, image, "isActive", "sortOrder", "parentId", "createdAt", "updatedAt") VALUES ('cmu86sc4c001phymoc2dx6qum', 'Gadgets', 'gadgets', NULL, NULL, true, 0, 'cmu86s8ts001jhymo67slkad6', '2026-09-19 09:30:09.372', '2026-09-19 09:30:09.372') ON CONFLICT DO NOTHING;


--
-- Data for Name: Coupon; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Coupon" (id, code, type, value, "minOrderAmount", "maxDiscount", "startDate", "endDate", "usageLimit", "perUserLimit", "usedCount", "isActive", "createdAt") VALUES ('cmu86x80s01l7hymowajz9m6c', 'WELCOME10', 'PERCENTAGE', 10.00, 3000.00, 2500.00, '2026-01-01 00:00:00', '2027-01-01 00:00:00', 1000, 1, 0, true, '2026-09-19 09:33:57.328') ON CONFLICT DO NOTHING;


--
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmxftqafe0001hy1c0ln3wpws', 'Belted Button-Front Midi Dress', 'belted-button-front-midi-dress', 'A timeless black midi dress with a flattering V-neckline, short sleeves and a full button-front. The gathered, flowing skirt and wrap belt with a statement buckle define the waist — effortless for work, brunch or an evening out.', 'V-neckline · short sleeves · button-front closure · wrap belt with metal buckle · gathered waist and full midi skirt.

Style it with flats for daytime, or heels and a shoulder bag for evenings.', 'Lightweight woven fabric.', 'Gentle machine wash cold or hand wash. Do not bleach. Iron on low.', 'PUBLISHED', 4690.00, NULL, true, true, false, 0.00, 0, 0, NULL, NULL, 'cmu86rd250004hymogh5dtfzm', NULL, '2026-12-09 07:45:55.265', '2026-12-09 07:45:55.265') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmvautbjd0001hywo9aub15ib', 'USB Rechargeable Electric Milk Frother', 'usb-rechargeable-electric-milk-frother', 'Bring the barista feeling home. Create smooth, creamy milk foam in seconds — perfect for cappuccino, latte, hot chocolate and milkshakes. Easy one-touch operation in a sleek, lightweight design that''s ideal for home, office and travel. Also great for whisking eggs and mixing drinks.', 'Package includes: 1 × USB rechargeable electric milk frother, 1 × USB charging cable.

How to use: Pour warm milk into a cup, place the whisk into the milk and switch it on. Move gently until you achieve your desired foam.

Delivery charges apply separately. Islandwide delivery available.', 'USB rechargeable, with a stainless steel whisk.', 'Rinse the whisk under warm water after use and wipe the handle dry. Do not submerge the handle.', 'DRAFT', 450.00, NULL, true, false, false, 0.00, 0, 0, NULL, NULL, 'cmu86s7sq001ihymoyt350iuq', NULL, '2026-10-16 10:58:00.744', '2026-12-09 08:13:07.137') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmxfun61x0001hyrwhr874302', 'Denim Button-Front Midi Dress', 'denim-button-front-midi-dress', 'A sleeveless denim midi dress in a soft mid-blue wash. A neat band collar and full button-front lead into a fitted bodice with gathered side panels, so the skirt flares beautifully as you move — casual-chic for brunch, shopping or weekend outings.', 'Sleeveless · band collar · full button-front · fitted bodice with gathered side panels · flared midi skirt.

Style it with white sandals and a shoulder bag for an easy day look.', 'Washed denim.', 'Machine wash cold inside out with similar colours. Do not bleach. Iron on medium.', 'PUBLISHED', 5100.00, NULL, true, true, false, 0.00, 0, 1, NULL, NULL, 'cmu86rd250004hymogh5dtfzm', NULL, '2026-12-09 08:11:29.242', '2026-12-09 08:48:48.284') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmvaukjry0001hybce9o7sm3k', 'Cherry Bloom Graphic Tee', 'cherry-bloom-graphic-tee', 'A sweet, playful tee in fresh mint with a glossy cherry graphic and bubble-letter "Cherry Bloom" print. Easy to dress up or down all summer long.', 'Relaxed, slightly oversized fit with a classic crew neck and short sleeves. Model wears size L.', '100% Cotton', 'Machine wash cold inside out. Do not bleach. Do not iron directly on the print.', 'PUBLISHED', 2490.00, NULL, true, true, false, 0.00, 0, 0, NULL, NULL, 'cmu86rff40008hymo6wqu5of5', NULL, '2026-10-16 10:51:11.509', '2026-10-16 10:51:11.509') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmvaukm7e0009hybcfe3edj4s', 'Grow At Your Own Pace Tee', 'grow-at-your-own-pace-tee', 'Soft baby-pink tee featuring a hand-painted floral illustration and the reminder to "Grow at your own pace". A gentle, feel-good everyday staple.', 'Relaxed, slightly oversized fit with a classic crew neck and short sleeves. Model wears size L.', '100% Cotton', 'Machine wash cold inside out. Do not bleach. Do not iron directly on the print.', 'PUBLISHED', 2490.00, NULL, true, true, false, 0.00, 0, 0, NULL, NULL, 'cmu86rff40008hymo6wqu5of5', NULL, '2026-10-16 10:51:14.666', '2026-10-16 10:51:14.666') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmvaukns7000hhybcr8e75lxn', 'Queen Graphic Tee', 'queen-graphic-tee', 'A bold pop-art tee in soft pink with a "Queen" portrait print and the line "the style is born, not paid". Statement style with an easy, relaxed fit.', 'Relaxed, slightly oversized fit with a classic crew neck and short sleeves. Model wears size L.', '100% Cotton', 'Machine wash cold inside out. Do not bleach. Do not iron directly on the print.', 'PUBLISHED', 2490.00, NULL, true, true, false, 0.00, 0, 0, NULL, NULL, 'cmu86rff40008hymo6wqu5of5', NULL, '2026-10-16 10:51:16.711', '2026-10-16 10:51:16.711') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmvaukr4n000uhybcp2w72tbv', 'Beauty City Matte Lipstick', 'beauty-city-matte-lipstick', 'Pretty lips, prettier mood. A beautifully matte lipstick in a stylish, easy-to-carry case — perfect for everyday glam. Available in multiple shades.', 'Price is per lipstick. Choose your shade by number. Delivery charges apply separately.', 'Matte lipstick in a sculpted red case.', 'Keep capped and store away from direct heat and sunlight.', 'PUBLISHED', 400.00, NULL, true, true, false, 0.00, 0, 0, NULL, NULL, 'cmu86s1m10017hymombvvues5', NULL, '2026-10-16 10:51:21.047', '2026-10-16 10:51:21.047') ON CONFLICT DO NOTHING;
INSERT INTO public."Product" (id, name, slug, description, details, material, "careInstructions", status, "basePrice", "salePrice", "isNew", "isFeatured", "isBestSeller", "ratingAvg", "ratingCount", "soldCount", "metaTitle", "metaDescription", "categoryId", "brandId", "createdAt", "updatedAt") VALUES ('cmvaukpd2000phybc1zu7rzmy', 'Salt & Pepper Shaker', 'salt-pepper-shaker', 'Give your kitchen counter a simple, stylish touch. A neat stainless steel and glass shaker that''s practical for everyday cooking and a cute little addition to your dining table. Choose Salt or Pepper — or add both to your bag for Rs. 900.', 'Price is per shaker. Package includes 1 × shaker (Salt or Pepper, as selected).', 'Stainless steel and glass', 'Hand wash and dry thoroughly before refilling.', 'DRAFT', 450.00, NULL, true, false, false, 0.00, 0, 0, NULL, NULL, 'cmu86s7sq001ihymoyt350iuq', NULL, '2026-10-16 10:51:18.759', '2026-12-09 08:13:07.137') ON CONFLICT DO NOTHING;


--
-- Data for Name: ProductImage; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvautbjd0002hywon6gcg9dc', 'cmvautbjd0001hywo9aub15ib', '/images/products/electric-milk-frother.jpg', 'USB Rechargeable Electric Milk Frother', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxftqafg0002hy1c1o2zka98', 'cmxftqafe0001hy1c0ln3wpws', '/images/products/belted-midi-dress-front.jpg', 'Belted Button-Front Midi Dress', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxftqafg0003hy1ccd671v7z', 'cmxftqafe0001hy1c0ln3wpws', '/images/products/belted-midi-dress-model.jpg', 'Belted Button-Front Midi Dress', 1, true, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxftqafh0004hy1ci7mm51nb', 'cmxftqafe0001hy1c0ln3wpws', '/images/products/belted-midi-dress-styled.jpg', 'Belted Button-Front Midi Dress', 2, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxftqafh0005hy1c1rfp16yc', 'cmxftqafe0001hy1c0ln3wpws', '/images/products/belted-midi-dress-seated.jpg', 'Belted Button-Front Midi Dress', 3, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxftqafh0006hy1cemp4epzn', 'cmxftqafe0001hy1c0ln3wpws', '/images/products/belted-midi-dress-back.jpg', 'Belted Button-Front Midi Dress', 4, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxfvz5pe0004jv08zft73e8z', 'cmxfun61x0001hyrwhr874302', '/images/products/denim-midi-dress-front.jpg', 'Denim Button-Front Midi Dress', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxfvz5pe0005jv08ymmi9c9n', 'cmxfun61x0001hyrwhr874302', '/images/products/denim-midi-dress-model.jpg', 'Denim Button-Front Midi Dress', 1, true, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxfvz5pe0006jv08i7ekrars', 'cmxfun61x0001hyrwhr874302', '/images/products/denim-midi-dress-back.jpg', 'Denim Button-Front Midi Dress', 2, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxfvz5pe0007jv0845sfo2kp', 'cmxfun61x0001hyrwhr874302', '/images/products/denim-midi-dress-twirl.jpg', 'Denim Button-Front Midi Dress', 3, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmxfvz5pe0008jv08vg5ymb5g', 'cmxfun61x0001hyrwhr874302', '/images/products/denim-midi-dress-4.jpg', 'Denim Button-Front Midi Dress', 4, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukjry0002hybcr0gdpfcp', 'cmvaukjry0001hybce9o7sm3k', '/images/products/cherry-bloom-tee.jpg', 'Cherry Bloom Graphic Tee', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukm7e000ahybc8nyloont', 'cmvaukm7e0009hybcfe3edj4s', '/images/products/grow-at-your-own-pace-tee.jpg', 'Grow At Your Own Pace Tee', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukns7000ihybcmrlwmfgo', 'cmvaukns7000hhybcr8e75lxn', '/images/products/queen-tee.jpg', 'Queen Graphic Tee', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukpd2000qhybci2061ja7', 'cmvaukpd2000phybc1zu7rzmy', '/images/products/salt-pepper-shaker.jpg', 'Salt & Pepper Shaker', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukr4n000vhybcythbw9nx', 'cmvaukr4n000uhybcp2w72tbv', '/images/products/beauty-city-lipstick-model.jpg', 'Beauty City Matte Lipstick', 0, false, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukr4n000whybct6ekco4d', 'cmvaukr4n000uhybcp2w72tbv', '/images/products/beauty-city-lipstick-display.jpg', 'Beauty City Matte Lipstick', 1, true, NULL) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukr4n000xhybclfzwwkgf', 'cmvaukr4n000uhybcp2w72tbv', '/images/products/beauty-city-lipstick-01.jpg', 'Beauty City Matte Lipstick', 2, false, 'Shade 01') ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukr4n000yhybcrsv3vj0r', 'cmvaukr4n000uhybcp2w72tbv', '/images/products/beauty-city-lipstick-02.jpg', 'Beauty City Matte Lipstick', 3, false, 'Shade 02') ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukr4n000zhybcs8x6tbdg', 'cmvaukr4n000uhybcp2w72tbv', '/images/products/beauty-city-lipstick-03.jpg', 'Beauty City Matte Lipstick', 4, false, 'Shade 03') ON CONFLICT DO NOTHING;
INSERT INTO public."ProductImage" (id, "productId", url, "altText", "sortOrder", "isHover", color) VALUES ('cmvaukr4n0010hybchp8obwpj', 'cmvaukr4n000uhybcp2w72tbv', '/images/products/beauty-city-lipstick-05.jpg', 'Beauty City Matte Lipstick', 5, false, 'Shade 05') ON CONFLICT DO NOTHING;


--
-- Data for Name: Tag; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: ProductTag; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: ProductVariant; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvautbjd0003hywojrewlzji', 'cmvautbjd0001hywo9aub15ib', 'USB-RECHARGEABLE-ELECTRIC-MILK-FROTHER-BLACK', 'Black', '#1F2326', NULL, 450.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxftqafh0007hy1c2m3506u6', 'cmxftqafe0001hy1c0ln3wpws', 'BELTED-BUTTON-FRONT-MIDI-DRESS-BLACK-S', 'Black', '#111111', 'S', 4690.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxftqafh0008hy1ci38d0vjk', 'cmxftqafe0001hy1c0ln3wpws', 'BELTED-BUTTON-FRONT-MIDI-DRESS-BLACK-M', 'Black', '#111111', 'M', 4690.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxftqafh0009hy1c01n757g6', 'cmxftqafe0001hy1c0ln3wpws', 'BELTED-BUTTON-FRONT-MIDI-DRESS-BLACK-L', 'Black', '#111111', 'L', 4690.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxftqafh000ahy1czdiasz2w', 'cmxftqafe0001hy1c0ln3wpws', 'BELTED-BUTTON-FRONT-MIDI-DRESS-BLACK-XL', 'Black', '#111111', 'XL', 4690.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxftqafh000bhy1cp1ol169x', 'cmxftqafe0001hy1c0ln3wpws', 'BELTED-BUTTON-FRONT-MIDI-DRESS-BLACK-XXL', 'Black', '#111111', 'XXL', 4690.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxfun61z0007hyrwrifmv7gb', 'cmxfun61x0001hyrwhr874302', 'DENIM-BUTTON-FRONT-MIDI-DRESS-DENIM-BLUE-S', 'Denim Blue', '#4A6A9B', 'S', 5100.00, NULL, 4, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxfun61z0008hyrwzunyh8jd', 'cmxfun61x0001hyrwhr874302', 'DENIM-BUTTON-FRONT-MIDI-DRESS-DENIM-BLUE-M', 'Denim Blue', '#4A6A9B', 'M', 5100.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxfun61z0009hyrw2mqev6kc', 'cmxfun61x0001hyrwhr874302', 'DENIM-BUTTON-FRONT-MIDI-DRESS-DENIM-BLUE-L', 'Denim Blue', '#4A6A9B', 'L', 5100.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxfun61z000ahyrwrulfth5n', 'cmxfun61x0001hyrwhr874302', 'DENIM-BUTTON-FRONT-MIDI-DRESS-DENIM-BLUE-XL', 'Denim Blue', '#4A6A9B', 'XL', 5100.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmxfun61z000bhyrwdsp6n42o', 'cmxfun61x0001hyrwhr874302', 'DENIM-BUTTON-FRONT-MIDI-DRESS-DENIM-BLUE-XXL', 'Denim Blue', '#4A6A9B', 'XXL', 5100.00, NULL, 5, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukjry0003hybc3wu7fib9', 'cmvaukjry0001hybce9o7sm3k', 'CHERRY-BLOOM-GRAPHIC-TEE-MINT-S', 'Mint', '#A6E8CF', 'S', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukjry0004hybc651qfksn', 'cmvaukjry0001hybce9o7sm3k', 'CHERRY-BLOOM-GRAPHIC-TEE-MINT-M', 'Mint', '#A6E8CF', 'M', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukjry0005hybcbgjeayl4', 'cmvaukjry0001hybce9o7sm3k', 'CHERRY-BLOOM-GRAPHIC-TEE-MINT-L', 'Mint', '#A6E8CF', 'L', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukjry0006hybcvfoay1oz', 'cmvaukjry0001hybce9o7sm3k', 'CHERRY-BLOOM-GRAPHIC-TEE-MINT-XL', 'Mint', '#A6E8CF', 'XL', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukjry0007hybcxmar10br', 'cmvaukjry0001hybce9o7sm3k', 'CHERRY-BLOOM-GRAPHIC-TEE-MINT-XXL', 'Mint', '#A6E8CF', 'XXL', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukm7e000bhybcn43hm0xi', 'cmvaukm7e0009hybcfe3edj4s', 'GROW-AT-YOUR-OWN-PACE-TEE-PINK-S', 'Pink', '#F7C6D6', 'S', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukm7e000chybcceteowkv', 'cmvaukm7e0009hybcfe3edj4s', 'GROW-AT-YOUR-OWN-PACE-TEE-PINK-M', 'Pink', '#F7C6D6', 'M', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukm7e000dhybcz6xckqm7', 'cmvaukm7e0009hybcfe3edj4s', 'GROW-AT-YOUR-OWN-PACE-TEE-PINK-L', 'Pink', '#F7C6D6', 'L', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukm7e000ehybcy0xpxihu', 'cmvaukm7e0009hybcfe3edj4s', 'GROW-AT-YOUR-OWN-PACE-TEE-PINK-XL', 'Pink', '#F7C6D6', 'XL', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukm7e000fhybcxzslprb2', 'cmvaukm7e0009hybcfe3edj4s', 'GROW-AT-YOUR-OWN-PACE-TEE-PINK-XXL', 'Pink', '#F7C6D6', 'XXL', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukns8000jhybcbecvokl7', 'cmvaukns7000hhybcr8e75lxn', 'QUEEN-GRAPHIC-TEE-PINK-S', 'Pink', '#F6CBD5', 'S', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukns8000khybcrbbpwwnh', 'cmvaukns7000hhybcr8e75lxn', 'QUEEN-GRAPHIC-TEE-PINK-M', 'Pink', '#F6CBD5', 'M', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukns8000lhybcz9ql08a7', 'cmvaukns7000hhybcr8e75lxn', 'QUEEN-GRAPHIC-TEE-PINK-L', 'Pink', '#F6CBD5', 'L', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukns8000mhybcseo4kyf8', 'cmvaukns7000hhybcr8e75lxn', 'QUEEN-GRAPHIC-TEE-PINK-XL', 'Pink', '#F6CBD5', 'XL', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukns8000nhybcs3ptpok2', 'cmvaukns7000hhybcr8e75lxn', 'QUEEN-GRAPHIC-TEE-PINK-XXL', 'Pink', '#F6CBD5', 'XXL', 2490.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukpd2000rhybctalzcat3', 'cmvaukpd2000phybc1zu7rzmy', 'SALT-PEPPER-SHAKER-SILVER-SALT', 'Silver', '#C9CCCF', 'Salt', 450.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukpd3000shybc1ya24eb0', 'cmvaukpd2000phybc1zu7rzmy', 'SALT-PEPPER-SHAKER-SILVER-PEPPER', 'Silver', '#C9CCCF', 'Pepper', 450.00, NULL, 10, 0, NULL, true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukr4n0011hybchww5dcnq', 'cmvaukr4n000uhybcp2w72tbv', 'BEAUTY-CITY-MATTE-LIPSTICK-SHADE-01', 'Shade 01', '#9A4A5E', NULL, 400.00, NULL, 10, 0, '/images/products/beauty-city-lipstick-01.jpg', true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukr4n0012hybckm2wk3yk', 'cmvaukr4n000uhybcp2w72tbv', 'BEAUTY-CITY-MATTE-LIPSTICK-SHADE-02', 'Shade 02', '#C8406F', NULL, 400.00, NULL, 10, 0, '/images/products/beauty-city-lipstick-02.jpg', true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukr4n0013hybcjv44r765', 'cmvaukr4n000uhybcp2w72tbv', 'BEAUTY-CITY-MATTE-LIPSTICK-SHADE-03', 'Shade 03', '#B0278C', NULL, 400.00, NULL, 10, 0, '/images/products/beauty-city-lipstick-03.jpg', true) ON CONFLICT DO NOTHING;
INSERT INTO public."ProductVariant" (id, "productId", sku, color, "colorHex", size, price, "salePrice", stock, "reservedStock", image, "isActive") VALUES ('cmvaukr4n0014hybc37hf0top', 'cmvaukr4n000uhybcp2w72tbv', 'BEAUTY-CITY-MATTE-LIPSTICK-SHADE-05', 'Shade 05', '#B86B72', NULL, 400.00, NULL, 10, 0, '/images/products/beauty-city-lipstick-05.jpg', true) ON CONFLICT DO NOTHING;


--
-- PostgreSQL database dump complete
--

COMMIT;
