import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

// Real product catalog & photos taken from the original site
// (PT. Anis Export Indonesia - anisexportindonesia.co.id)
type SeedProduct = { name: string; category: string; image: string; sortOrder: number };

const PRODUCTS: SeedProduct[] = [
  { name: "Cocopeat Block 5 Kg - High EC & Low EC", category: "coconut-derivative", image: "/images/COCOPEAT-BLOK-5-KG-HIGH-EC-LOW-EC-150x150.jpeg", sortOrder: 0 },
  { name: "COCOPEAT", category: "coconut-derivative", image: "/images/COCOPEAT-150x150.jpeg", sortOrder: 1 },
  { name: "Cocopeat in Warehouse", category: "coconut-derivative", image: "/images/DI-GUDANG-COCOPEAT-150x150.jpeg", sortOrder: 2 },
  { name: "Processed Organic Flour", category: "coconut-derivative", image: "/images/OLAHAN-ORGANIC-FLOUR-150x150.jpeg", sortOrder: 3 },
  { name: "ORGANIC COCONUT FLOUR", category: "coconut-derivative", image: "/images/ORGANIC-COCONUT-FLOUR-150x150.jpeg", sortOrder: 4 },
  { name: "Coconut Processing (At Factory)", category: "coconut-derivative", image: "/images/di-pabrik-150x150.jpeg", sortOrder: 5 },
  { name: "Factory Processed Product", category: "coconut-derivative", image: "/images/hasil-olah-pabrik-150x150.jpeg", sortOrder: 6 },
  { name: "COCOFIBER", category: "coconut-derivative", image: "/images/WhatsApp-Image-2022-07-30-at-00.55.25-150x150.jpeg", sortOrder: 7 },
  { name: "Palm Sugar (2)", category: "coconut-derivative", image: "/images/PALM-SUGAR-2-150x150.jpeg", sortOrder: 8 },
  { name: "Palm Sugar - Progress", category: "coconut-derivative", image: "/images/PROGRESS-PALM-SUGAR-150x150.jpeg", sortOrder: 9 },
  { name: "SUGAR", category: "coconut-derivative", image: "/images/SUGAR-150x150.jpeg", sortOrder: 10 },
  { name: "PALM SUGAR", category: "coconut-derivative", image: "/images/PALM-SUGAR-150x150.jpeg", sortOrder: 11 },
  { name: "PALM SUGAR 1", category: "coconut-derivative", image: "/images/PALM-SUGAR-1-150x150.jpeg", sortOrder: 12 },
  { name: "Cane Brown Solid Sugar", category: "coconut-derivative", image: "/images/CANE-BROWN-SOLID-SUGAR-150x150.jpeg", sortOrder: 13 },
  { name: "Sugar Progress 2", category: "coconut-derivative", image: "/images/PROGREE-2-150x150.jpeg", sortOrder: 14 },
  { name: "Sugar - Progress", category: "coconut-derivative", image: "/images/PROGRESS-150x150.jpeg", sortOrder: 15 },
  { name: "Organic Cococnut Flour", category: "coconut-derivative", image: "/images/WhatsApp-Image-2022-07-11-at-21.49.41-300x300.jpeg", sortOrder: 16 },
  { name: "Oven", category: "coconut-derivative", image: "/images/WhatsApp-Image-2022-07-11-at-21.49.52-300x300.jpeg", sortOrder: 17 },
  { name: "In Progress", category: "coconut-derivative", image: "/images/WhatsApp-Image-2022-07-11-at-21.50.02-300x300.jpeg", sortOrder: 18 },
  { name: "ORGANIC COCONUT SUGAR", category: "coconut-derivative", image: "/images/WhatsApp-Image-2022-07-11-at-21.49.23-300x300.jpeg", sortOrder: 19 },
  { name: "Coconut Cream 200 ml - Fat 24%", category: "coconut-derivative", image: "/images/COCONUT-CREAM-200-MILILITER-FAT-24-150x150.jpeg", sortOrder: 20 },
  { name: "Coconut Milk 1 Liter - Fat 18%", category: "coconut-derivative", image: "/images/COCONUT-MILK-1-LITER-FAT-18--150x150.jpeg", sortOrder: 21 },
  { name: "Coconut Milk 200 ml - Fat 18%", category: "coconut-derivative", image: "/images/COCONUT-MILK-200-MILILITER-FAT-18-150x150.jpeg", sortOrder: 22 },
  { name: "COPRA A,B,C", category: "coconut-derivative", image: "/images/copraa-150x150.jpeg", sortOrder: 23 },
  { name: "copra", category: "coconut-derivative", image: "/images/copra-2-150x150.jpeg", sortOrder: 24 },
  { name: "SEMI HUSKED COCONUT", category: "coconut-derivative", image: "/images/SEMI-HUSKED-COCONUT-150x150.jpeg", sortOrder: 25 },
  { name: "FINE & MEDIUM GRADE", category: "coconut-derivative", image: "/images/FINE-MEDIUM-GRADE-150x150.jpeg", sortOrder: 26 },
  { name: "Low Fat Desiccated Coconut - Grade Fine", category: "coconut-derivative", image: "/images/LAW-FAT-DESICCATED-COCONUT-GRADE-FINE-150x150.jpeg", sortOrder: 27 },
  { name: "Low Fat Desiccated Coconut - Process", category: "coconut-derivative", image: "/images/PROSES-LAW-FAT-DESICCATED-COCONUT--150x150.jpeg", sortOrder: 28 },
  { name: "Coconut Milk 1 Liter - Fat 24%", category: "coconut-derivative", image: "/images/COCONUT-MILK-1-LITER-FAT-18--150x150.jpeg", sortOrder: 29 },
  { name: "Cardamom", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.11.16-300x225.jpeg", sortOrder: 30 },
  { name: "Galangal ( Dried & Sliced )", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.15.30-300x225.jpeg", sortOrder: 31 },
  { name: "Black Tea Grade A BOPF", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.26.17-150x150.jpeg", sortOrder: 32 },
  { name: "Black Tea Grade A PF", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.26.57-150x150.jpeg", sortOrder: 33 },
  { name: "Black Tea Grade A - BOP", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.27.24-150x150.jpeg", sortOrder: 34 },
  { name: "Red Onion Grade A", category: "spices", image: "/images/WhatsApp-Image-2022-07-30-at-02.49.53-150x150.jpeg", sortOrder: 35 },
  { name: "Black Pepper", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.11.57-300x225.jpeg", sortOrder: 36 },
  { name: "Turmeric ( Dried & Sliced )", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.23.20-300x225.jpeg", sortOrder: 37 },
  { name: "Robusta Coffee Grade 1", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.28.14-150x150.jpeg", sortOrder: 38 },
  { name: "Robusta Coffee (Grade 1)", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.28.20-150x150.jpeg", sortOrder: 39 },
  { name: "Vanilla Tahiti & Planifolia", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.34.05-150x150.jpeg", sortOrder: 40 },
  { name: "Clove", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.13.20-300x225.jpeg", sortOrder: 41 },
  { name: "Red Ginger ( Dried & Sliced )", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.24.23-300x225.jpeg", sortOrder: 42 },
  { name: "Arabica Kintamani Coffee Grade A", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.28.46-150x150.jpeg", sortOrder: 43 },
  { name: "Vanilla Extract & Powder Grade A", category: "spices", image: "/images/WhatsApp-Image-2022-07-30-at-02.58.38-150x150.jpeg", sortOrder: 44 },
  { name: "Ginger ( Dried & Sliced )", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.14.22-300x225.jpeg", sortOrder: 45 },
  { name: "Cinnamon", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.25.24-150x150.jpeg", sortOrder: 46 },
  { name: "Robusta Green Coffee Beans Grade A", category: "spices", image: "/images/WhatsApp-Image-2022-07-09-at-20.30.49-150x150.jpeg", sortOrder: 47 },
  { name: "Hazelnut", category: "spices", image: "/images/WhatsApp-Image-2022-07-29-at-00.13.55-1-150x150.jpeg", sortOrder: 48 },
  { name: "Orange", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.41.43-150x150.jpeg", sortOrder: 49 },
  { name: "Snake Fruit (Salak)", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.45.46-1-300x225.jpeg", sortOrder: 50 },
  { name: "Mangosteen", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-20.00.05-150x150.jpeg", sortOrder: 51 },
  { name: "Avocado", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.42.54-300x225.jpeg", sortOrder: 52 },
  { name: "Dragon Fruit Grade A", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.54.58-150x150.jpeg", sortOrder: 53 },
  { name: "Melon Grade A", category: "fruits", image: "/images/WhatsApp-Image-2022-07-30-at-07.27.48-150x150.jpeg", sortOrder: 54 },
  { name: "Guava Krystal", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.47.40-300x225.jpeg", sortOrder: 55 },
  { name: "Mangoes", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.48.52-150x150.jpeg", sortOrder: 56 },
  { name: "Durian", category: "fruits", image: "/images/WhatsApp-Image-2022-07-30-at-07.36.06-1-150x150.jpeg", sortOrder: 57 },
  { name: "Banana Cavendish", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.46.33-300x225.jpeg", sortOrder: 58 },
  { name: "Pineapple", category: "fruits", image: "/images/WhatsApp-Image-2022-07-09-at-19.59.09-150x150.jpeg", sortOrder: 59 },
  { name: "Young Coconut", category: "fruits", image: "/images/WhatsApp-Image-2022-07-30-at-07.36.04-150x150.jpeg", sortOrder: 60 },
  { name: "Premium Coconut Briquette (for Shisha)", category: "charcoal-briquettes", image: "/images/WhatsApp-Image-2022-07-30-at-10.07.35-150x150.jpeg", sortOrder: 61 },
  { name: "BBQ Charcoal Briquette", category: "charcoal-briquettes", image: "/images/WhatsApp-Image-2022-07-30-at-10.12.26-150x150.jpeg", sortOrder: 62 },
  { name: "Husk Charcoal", category: "charcoal-briquettes", image: "/images/WhatsApp-Image-2022-07-30-at-10.41.44-150x150.jpeg", sortOrder: 63 },
  { name: "Coconut Charcoal Briquette Gold", category: "charcoal-briquettes", image: "/images/WhatsApp-Image-2022-07-30-at-10.37.37-150x150.jpeg", sortOrder: 64 },
  { name: "Coconut Charcoal Briquette Diamond", category: "charcoal-briquettes", image: "/images/WhatsApp-Image-2022-07-30-at-10.37.56-150x150.jpeg", sortOrder: 65 },
  { name: "RBD Coconut Oil Grade A", category: "oil", image: "/images/WhatsApp-Image-2022-07-30-at-16.05.24-150x150.jpeg", sortOrder: 66 },
  { name: "Crude Coconut Oil", category: "oil", image: "/images/WhatsApp-Image-2022-07-30-at-16.06.13-150x150.jpeg", sortOrder: 67 },
  { name: "Virgin Coconut Oil", category: "oil", image: "/images/WhatsApp-Image-2022-07-30-at-16.07.54-150x150.jpeg", sortOrder: 68 },
  { name: "Yellow Corn", category: "other-product", image: "/images/WhatsApp-Image-2022-07-09-at-23.07.21-150x150.jpeg", sortOrder: 69 },
  { name: "Recycled HDPE - Grade 3", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.43-1-150x150.jpeg", sortOrder: 70 },
  { name: "Palm Broom Stick", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.47-1-150x150.jpeg", sortOrder: 71 },
  { name: "Tapioca Flour", category: "other-product", image: "/images/WhatsApp-Image-2022-07-09-at-23.08.06-150x150.jpeg", sortOrder: 72 },
  { name: "Recycled HDPE - Grade 2", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.42-1-150x150.jpeg", sortOrder: 73 },
  { name: "Roster Beton Putih - Grade A", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.48-1-150x150.jpeg", sortOrder: 74 },
  { name: "Virgin LDPE", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.39-1-150x150.jpeg", sortOrder: 75 },
  { name: "Recycled HDPE - Grade 3 ( Color, RGB )", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.44-1-150x150.jpeg", sortOrder: 76 },
  { name: "Roster Beton Merah - Grade B", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.15.02-1-150x150.jpeg", sortOrder: 77 },
  { name: "Recycled LDPE - Grade 2", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.40-1-150x150.jpeg", sortOrder: 78 },
  { name: "Recycled HDPE - Grade 4 ( Color, RGB )", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.45-150x150.jpeg", sortOrder: 79 },
  { name: "Gray Concrete Roster - Grade C", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.15.04-2-150x150.jpeg", sortOrder: 80 },
  { name: "HDPE - Virgin", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.41-150x150.jpeg", sortOrder: 81 },
  { name: "Recycled HDPE - Grade 5 (Black)", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.45-1-150x150.jpeg", sortOrder: 82 },
  { name: "Recycled HDPE - Grade 1", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.41-1-150x150.jpeg", sortOrder: 83 },
  { name: "Recycled Plastic Bag 0.025 x 40 x 65 cm ( Red,Green , White , Blue , Black )", category: "other-product", image: "/images/WhatsApp-Image-2022-07-12-at-03.14.45-2-150x150.jpeg", sortOrder: 84 },
];

const BLOG_POSTS = [
  {
    title: "Cocopeat Blocks: Why Global Growers Choose Indonesian Growing Media",
    slug: "cocopeat-blocks-global-growing-media",
    excerpt:
      "Cocopeat blocks 5 kg with High EC and Low EC grades are becoming the preferred growing media for greenhouses and nurseries around the world. Here is what importers should check before ordering.",
    content:
      "Cocopeat — made from processed coconut husk — holds water up to 8 times its own weight while keeping excellent air porosity for plant roots. That is why greenhouse operators, nurseries and substrate blenders in Europe, the Middle East and Asia keep increasing their imports of washed cocopeat blocks from Indonesia.\n\nAt PT. Anis Export Indonesia we supply 5 kg cocopeat blocks in both High EC and Low EC (washed) grades, with fine and medium mesh options. Before shipment, every batch is checked for moisture content, electrical conductivity and expansion volume, then compressed and packed on pallets for efficient container loading.\n\nIf you are comparing suppliers, always ask for the product specification sheet, a recent lab analysis and photos of the actual warehouse stock. We are happy to send samples before buyers commit to a full container.",
    image: "/images/COCOPEAT-BLOK-5-KG-HIGH-EC-LOW-EC-150x150.jpeg",
    category: "Coconut Products",
    publishedAt: new Date("2022-08-01T00:00:00.000Z"),
  },
  {
    title: "Indonesian Spices: Carrying the Heritage of the Spice Islands to the World",
    slug: "indonesian-spices-heritage-to-the-world",
    excerpt:
      "Cardamom, cloves, pepper, vanilla, turmeric and ginger made Indonesia famous centuries ago. Today the same spices are prepared with modern grading and export documentation for importers worldwide.",
    content:
      "Long before modern trade routes, the spice islands of Indonesia attracted merchants from across the globe. That heritage is alive today: Indonesian cardamom, cloves, black pepper, turmeric, ginger, vanilla and teas are still graded and exported to food processors, spice houses and retailers around the world.\n\nOur sourcing team works directly with farmers and collectors in the production areas, then dries and sorts the spices at partner facilities before packing. For every shipment we prepare complete export documents — including phytosanitary certificate and certificate of origin — so goods clear customs smoothly at the destination port.\n\nWhether you need a mixed container of several spices or a full container of a single grade, our team can help you plan the most efficient shipment.",
    image: "/images/WhatsApp-Image-2022-07-09-at-20.11.16-300x225.jpeg",
    category: "Spices",
    publishedAt: new Date("2022-07-18T00:00:00.000Z"),
  },
  {
    title: "Coconut Charcoal Briquettes: A Practical Guide for Shisha & BBQ Importers",
    slug: "coconut-charcoal-briquettes-guide-importers",
    excerpt:
      "Coconut charcoal briquettes burn longer, cleaner and odorless — the reason shisha lounges and BBQ brands keep switching. Learn the specifications that matter: ash content, burning time and moisture.",
    content:
      "Not all charcoal is created equal. Coconut shell charcoal briquettes are prized because they burn longer than wood charcoal, produce very little ash and leave no smell or sparks — exactly what premium shisha lounges and BBQ brands look for.\n\nWhen evaluating a briquette supplier, focus on three specifications: ash content (ideally below 3% for cube briquettes), burning time (typically 2 hours or more for 25 mm cubes) and moisture (max 7-8%). Packing is equally important — inner boxes and master cartons must protect the cubes from humidity and crushing during the long sea voyage.\n\nWe export premium coconut briquettes for shisha and BBQ in custom sizes and private-label packing, and we can arrange consolidated shipments for buyers who want to test several specifications before scaling up.",
    image: "/images/WhatsApp-Image-2022-07-30-at-10.07.35-150x150.jpeg",
    category: "Charcoal Briquettes",
    publishedAt: new Date("2022-07-05T00:00:00.000Z"),
  },
  {
    title: "Exporting Fresh Tropical Fruits: Quality Starts at the Harvest",
    slug: "exporting-fresh-tropical-fruits-quality-harvest",
    excerpt:
      "Mangosteen, salak, dragon fruit, avocado and banana cavendish are among Indonesia's most requested fruits. Cold chain discipline and correct harvest maturity decide the success of every shipment.",
    content:
      "Fresh fruit is the most demanding category in agricultural export. Harvest maturity must match the transit time: fruit picked too green never develops full flavor, while fruit picked too ripe will not survive the journey. That is why our team coordinates directly with farmers on harvest schedules for every destination port.\n\nAfter harvest, fruits are sorted, graded and pre-cooled before packing into ventilated cartons. Mangosteen, salak, dragon fruit, avocado, durian and banana cavendish each require their own packing method and temperature range, and our export documents follow the phytosanitary requirements of the destination country.\n\nFor buyers exploring the Indonesian fruit season, we recommend starting with a trial pallet inside a consolidated shipment, then scaling to full refrigerated containers once the quality and demand are confirmed.",
    image: "/images/WhatsApp-Image-2022-07-09-at-20.00.05-150x150.jpeg",
    category: "Fruits",
    publishedAt: new Date("2022-06-20T00:00:00.000Z"),
  },
];

async function main() {
  console.log("Seeding database...");

  await db.contactMessage.deleteMany();
  await db.blogPost.deleteMany();
  await db.product.deleteMany();

  for (const p of PRODUCTS) {
    await db.product.create({ data: p });
  }
  for (const b of BLOG_POSTS) {
    await db.blogPost.create({ data: b });
  }

  console.log(
    `Seeded ${PRODUCTS.length} products and ${BLOG_POSTS.length} blog posts.`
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
