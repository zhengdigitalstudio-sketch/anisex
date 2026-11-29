import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  console.log("Resetting database to coal-only defaults...");

  // Clean slate: clear all editable data. Products and uploaded images are
  // removed entirely (the catalog is rebuilt by the admin from /admin). The
  // SiteContent row is deleted so the new coal category defaults apply. Blog
  // posts are cleared too -- the blog feature was removed per request, so we
  // wipe any leftover rows.
  await db.contactMessage.deleteMany();
  await db.blogPost.deleteMany();
  await db.product.deleteMany();
  await db.productImage.deleteMany();
  await db.siteContent.deleteMany();

  console.log(
    "Reset complete: 0 products, 3 coal categories (defaults), blog disabled."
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
