// One-off reset for the PRODUCTION database: delete every product and uploaded
// product image, delete all blog posts (the blog feature was removed), and
// delete the site-content row so the app falls back to the coal
// DEFAULT_SITE_CONTENT (coal nav, hero, about, gallery, meta). The old stored
// row held the pre-pivot coconut/agriculture content; preserving it would keep
// the old nav (with Blog), the cocopeat gallery and the coconut text. The admin
// re-edits and re-uploads from /admin after the reset.
//
// Run once against the production Turso database (uses the same hybrid client
// as the app: TURSO_DATABASE_URL + TURSO_AUTH_TOKEN -> Turso libSQL adapter):
//   TURSO_DATABASE_URL="libsql://..." TURSO_AUTH_TOKEN="..." bun scripts/reset-to-coal.ts
//
// (Equivalent to POST /api/admin/reset-to-coal on the deployed site, which runs
// the same logic server-side so you do not need the Turso credentials locally.)
import { db } from "../src/lib/db";
import { PRODUCT_CATEGORIES } from "../src/lib/site-data";

async function main() {
  console.log("Resetting to coal-only catalog (production)...");

  const products = await db.product.deleteMany({});
  const images = await db.productImage.deleteMany({});
  const posts = await db.blogPost.deleteMany({});
  // Drop the stored site-content row so the app uses the coal
  // DEFAULT_SITE_CONTENT (coal nav/hero/about/gallery/meta). See header comment.
  const content = await db.siteContent.deleteMany({});

  console.log("Reset complete:");
  console.log(`  deleted ${products.count} products`);
  console.log(`  deleted ${images.count} product images`);
  console.log(`  deleted ${posts.count} blog posts (blog feature removed)`);
  console.log(`  deleted ${content.count} site-content row(s) -> coal defaults apply`);
  console.log(
    `  catalog defaults: ${PRODUCT_CATEGORIES.length} coal categories: ${PRODUCT_CATEGORIES.map((c) => c.slug).join(", ")}`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
