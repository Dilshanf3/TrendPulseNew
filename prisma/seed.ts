import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const CATEGORY_TREE: Record<string, string[]> = {
  Women: ["Dresses", "Tops", "T-Shirts", "Blouses", "Jeans", "Pants", "Skirts", "Activewear"],
  Men: ["Shirts", "T-Shirts", "Jeans", "Pants", "Shorts", "Activewear"],
  Kids: ["Girls Clothing", "Boys Clothing", "Kids Shoes"],
  Beauty: ["Skincare", "Makeup", "Haircare", "Fragrance"],
  Home: ["Bedding", "Decor", "Kitchen"],
  Electronics: ["Audio", "Accessories", "Gadgets"],
};

/**
 * Idempotent and non-destructive: creates the admin account, category tree and coupon if
 * missing. Products are not seeded — they live in the database and are managed through the admin
 * portal. Never deletes or overwrites data, so it is safe to re-run against a live database.
 *
 * No passwords live in code. To create the first admin, pass them in when seeding:
 *   SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='a-long-unique-password' npm run db:seed
 * An existing admin's password is never changed by the seed.
 */
async function main() {
  console.log("Seeding TrendPulse database...");

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    if (adminPassword.length < 12) throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters");
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        email: adminEmail,
        name: "TrendPulse Admin",
        password: await bcrypt.hash(adminPassword, 12),
        role: "SUPER_ADMIN",
      },
    });
    console.log(`Admin account ensured: ${adminEmail}`);
  } else {
    console.log("Skipping admin account (set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create one).");
  }

  for (const [parentName, children] of Object.entries(CATEGORY_TREE)) {
    const parent = await prisma.category.upsert({
      where: { slug: parentName.toLowerCase() },
      update: {},
      create: {
        name: parentName,
        slug: parentName.toLowerCase(),
        description: `Shop the latest ${parentName.toLowerCase()} collection at TrendPulse.`,
        isActive: true,
      },
    });

    for (const childName of children) {
      const slug = `${childName.toLowerCase().replace(/\s+/g, "-")}`;
      await prisma.category.upsert({
        where: { slug },
        update: {},
        create: { name: childName, slug, parentId: parent.id, isActive: true },
      });
    }
  }

  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      type: "PERCENTAGE",
      value: 10,
      minOrderAmount: 3000,
      maxDiscount: 2500,
      startDate: new Date("2026-01-01"),
      endDate: new Date("2027-01-01"),
      usageLimit: 1000,
      perUserLimit: 1,
      isActive: true,
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
