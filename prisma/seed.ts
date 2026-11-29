import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

// Coal-focused sample articles (the site now sells only coal: thermal, coking,
// anthracite). Edit or delete any of them from /admin -> Artikel.
type SeedPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  publishedAt: Date;
};

const BLOG_POSTS: SeedPost[] = [
  {
    title: "Thermal Coal for Power Generation: What Importers Should Know",
    slug: "thermal-coal-for-power-generation",
    excerpt:
      "Thermal coal fuels most of the world's coal-fired power plants. For importers, the three numbers that matter most are calorific value, ash content and sulfur.",
    content:
      "Thermal coal — also called steam coal — is the grade burned in power plants to generate electricity. It ranges from sub-bituminous to bituminous, and Indonesia is one of the world's largest exporters, prized for relatively low sulfur and consistent quality.\n\nWhen evaluating a thermal coal cargo, buyers focus on a few key specifications. Calorific value (CV), usually expressed in kcal/kg or MJ/kg, determines how much energy each kilogram delivers. Ash content affects boiler fouling and ash disposal cost. Sulfur content matters for emissions compliance, and moisture affects the net usable energy after the fuel is dried in the furnace.\n\nA reliable supplier sends a recent independent analysis (typically from an inspection company such as SGS or CCIC) with every shipment, along with photos of the actual stockpile and loading. We are happy to share specifications and arrange samples before a buyer commits to a full cargo.",
    image: "/images/coal-thermal.png",
    category: "Thermal Coal",
    publishedAt: new Date("2022-08-01T00:00:00.000Z"),
  },
  {
    title: "Coking Coal and Steelmaking: Understanding Metallurgical Coal",
    slug: "coking-coal-and-steelmaking",
    excerpt:
      "Coking coal is converted into coke, the fuel and reducing agent that turns iron ore into steel in the blast furnace. Not every coal can make coke.",
    content:
      "Coking coal — or metallurgical coal — is the grade that, when heated in a coke oven without oxygen, fuses into coke: a hard, porous carbon that supports the burden in a blast furnace and reduces iron ore to liquid iron. Only coals with the right swelling, fluidity and low impurities can be used for this; most thermal coal cannot.\n\nSteel producers care about the coke's strength after reaction (CSR) and reactivity (CRI), the ash and sulfur levels, and the volatile matter that drives off during carbonization. A stable coking coal blend keeps blast-furnace operations smooth, so consistency between shipments matters as much as the headline numbers.\n\nWe help buyers source metallurgical coal in grades suited to their coke blend, with full specification sheets and export documentation for each shipment.",
    image: "/images/coal-coking.png",
    category: "Coking Coal",
    publishedAt: new Date("2022-07-18T00:00:00.000Z"),
  },
  {
    title: "Anthracite Coal: Properties and Uses of the Highest-Rank Coal",
    slug: "anthracite-coal-properties-and-uses",
    excerpt:
      "Anthracite is the highest rank of coal: hard, glossy, high in carbon and low in volatile matter. Its clean-burning profile suits metallurgical, industrial and specialty applications.",
    content:
      "Anthracite sits at the top of the coal ranking. It has the highest carbon content and the lowest volatile matter of all coals, which means it burns hot, slow and with little smoke — a clean-burning profile that few other coals match.\n\nThat combination makes anthracite valuable for several uses: as a reducing agent in metallurgical processes, in water filtration (anthracite filter media), in calcined form for electrode and specialty carbon applications, and for domestic and industrial heating where low smoke is required. Buyers typically specify fixed carbon, ash, sulfur and sizing (nut, pea, bean or lump).\n\nWe supply anthracite in screened sizes with consistent specifications, and we can arrange the right packaging and documentation for industrial buyers and importers.",
    image: "/images/coal-anthracite.png",
    category: "Anthracite Coal",
    publishedAt: new Date("2022-07-05T00:00:00.000Z"),
  },
];

async function main() {
  console.log("Resetting database to coal-only defaults...");

  // Clean slate: clear all editable data. Products and uploaded images are
  // removed entirely (the catalog is rebuilt by the admin from /admin). The
  // SiteContent row is deleted so the new coal category defaults apply.
  await db.contactMessage.deleteMany();
  await db.blogPost.deleteMany();
  await db.product.deleteMany();
  await db.productImage.deleteMany();
  await db.siteContent.deleteMany();

  for (const b of BLOG_POSTS) {
    await db.blogPost.create({ data: b });
  }

  console.log(
    `Reset complete: 0 products, 3 coal categories (defaults), ${BLOG_POSTS.length} blog posts.`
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
