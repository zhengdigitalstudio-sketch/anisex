// One-off reset for the PRODUCTION database: delete every product and uploaded
// product image, delete all blog posts (the blog feature was removed), and
// switch the site categories to the three coal categories (Thermal, Coking,
// Anthracite). Other site-content the admin has already edited (hero text,
// about, gallery, footer, ...) is preserved -- only the categories and the hero
// stats (which changed 7->3) are replaced.
//
// Run once against the production Turso database:
//   DATABASE_URL="libsql://..." bun scripts/reset-to-coal.ts
//
// (Optional, if your Turso DB uses an auth token:
//   DATABASE_URL="libsql://..." TURSO_AUTH_TOKEN="..." bun scripts/reset-to-coal.ts
//  -- @prisma/client reads both automatically from the Prisma datasource.)
import { PrismaClient } from "@prisma/client";
import { PRODUCT_CATEGORIES, STATS } from "../src/lib/site-data";

const db = new PrismaClient();

async function main() {
  console.log("Resetting to coal-only catalog (production)...");

  const products = await db.product.deleteMany({});
  const images = await db.productImage.deleteMany({});
  const posts = await db.blogPost.deleteMany({});

  // Replace only categories + hero.stats, keep every other field the admin
  // may have edited.
  const row = await db.siteContent.findUnique({ where: { id: "site" } });
  let stored: Record<string, unknown> = {};
  if (row?.data) {
    try {
      stored = JSON.parse(row.data) as Record<string, unknown>;
    } catch {
      stored = {};
    }
  }
  stored.categories = PRODUCT_CATEGORIES.map((c) => ({
    slug: c.slug,
    label: c.label,
    description: c.description,
    image: c.image,
  }));
  const hero = (stored.hero && typeof stored.hero === "object"
    ? { ...(stored.hero as Record<string, unknown>) }
    : {}) as Record<string, unknown>;
  hero.stats = STATS;
  stored.hero = hero;

  await db.siteContent.upsert({
    where: { id: "site" },
    create: { id: "site", data: JSON.stringify(stored) },
    update: { data: JSON.stringify(stored) },
  });

  console.log("Reset complete:");
  console.log(`  deleted ${products.count} products`);
  console.log(`  deleted ${images.count} product images`);
  console.log(`  deleted ${posts.count} blog posts (blog feature removed)`);
  console.log(
    `  categories set to ${PRODUCT_CATEGORIES.length} coal categories: ${PRODUCT_CATEGORIES.map((c) => c.slug).join(", ")}`
  );
  console.log(`  hero stats updated to ${STATS.length} items`);
  console.log("  (other site-content fields preserved)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
