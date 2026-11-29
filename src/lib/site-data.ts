export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const COMPANY = {
  name: "PT. Anis Export Indonesia",
  shortName: "Export Indonesia",
  tagline: "We take your business to next level",
  phone: "+62-81386201119",
  email: "Andi@anisexportindonesia.co.id",
  officeHours: "08:30AM - 06:00PM",
  address: {
    building: "MENARA CAKRAWALA",
    street:
      "Jl. M.H. Thamrin No.9, Floor 12, No.05A, RT.2/RW.1, Kb. Sirih, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10340",
  },
};

// Real photos from the original company site (wp-content uploads)
export const HERO_SLIDES = [
  {
    src: "/images/WhatsApp-Image-2022-07-28-at-16.42.45-1.jpeg",
    alt: "Business meeting of PT. Anis Export Indonesia team",
  },
  {
    src: "/images/WhatsApp-Image-2022-07-28-at-17.05.01.jpeg",
    alt: "Company discussion at the Menara Cakrawala office",
  },
];

export const ABOUT_IMAGES = {
  main: "/images/WhatsApp-Image-2022-07-28-at-17.05.01.jpeg",
  secondary: "/images/WhatsApp-Image-2022-07-11-at-21.49.52-300x300.jpeg",
};

export const WHY_US_IMAGE = "/images/handshake-partnership.jpg";

export const HERO_TEXT =
  "Since the first, Indonesia has been known as a tropical country that is rich in natural products such as herbs and spices and other quality products. Indonesia has exported agricultural products to various countries around the world, and PT. Anis Export Indonesia, can prepare the needs of importers from all over the world and export various kinds of products that can be exported abroad including from agriculture, plantations, animal husbandry, fisheries and others.";

export const ABOUT_TEXT =
  "As a young generation, we want to contribute to promoting natural products from Indonesia, so that they can have a greater positive impact on those involved in this business, as well as continue the struggle of our ancestors to bring these products to the world market.";

export const VISION =
  "To be the best exporter company in Indonesia for the spice sector and other products and always improve quality and quantity. Growing as a reliable and detail-oriented exporter company.";

export const MISSION = [
  "Provide the best customer service and establish good cooperation with our suppliers and partners.",
  "Become more aware of the opportunities around us without neglecting or diminishing what we have built.",
  "Improve the team's capabilities and knowledge to ensure we stay at the forefront of the global market trends.",
];

export type ProcessStep = {
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  step: number;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Business Planning",
    description:
      "Container cars come to the warehouse to pick up the product, planned carefully together with our partners.",
    image: "/images/WhatsApp-Image-2022-07-28-at-16.42.45-1.jpeg",
  },
  {
    step: 2,
    title: "Delivery Product",
    description:
      "Delivery to port with proper handling, keeping every shipment safe until the departure schedule.",
    image: "/images/logistics-truck.jpg",
  },
  {
    step: 3,
    title: "Arrived at the Port",
    description:
      "Loading process at port with complete documentation, ensuring your goods sail to the destination country on time.",
    image: "/images/logistics-port.jpg",
  },
];

export type Service = {
  title: string;
  description: string;
  image: string;
};

export const SERVICES: Service[] = [
  {
    title: "Export Sourcing & Quality Control",
    description:
      "We select the best products from trusted farmers and suppliers across Indonesia, inspect quality, packaging and certification so goods are ready to meet international standards.",
    image: "/images/WhatsApp-Image-2022-07-11-at-21.49.41-300x300.jpeg",
  },
  {
    title: "Export Documentation & Customs",
    description:
      "Complete handling of export documents, customs clearance, phytosanitary certificates, COO and all paperwork required for a smooth international shipment.",
    image: "/images/WhatsApp-Image-2022-07-28-at-17.05.01-768x515.jpeg",
  },
  {
    title: "Shipping & Logistics Arrangement",
    description:
      "FCL and LCL shipments by sea freight with competitive rates, consolidated cargo and real-time updates until goods arrive at the destination port.",
    image: "/images/logistics-ship.jpg",
  },
];

export type WhyChoose = {
  title: string;
  description: string;
  percent: number;
};

export const WHY_CHOOSE: WhyChoose[] = [
  {
    title: "Planning",
    description:
      "Structured export planning for every shipment, minimizing risk and maximizing efficiency.",
    percent: 80,
  },
  {
    title: "Advices",
    description:
      "Free consultation on products, market opportunities and export regulations for your business.",
    percent: 90,
  },
  {
    title: "Strategy",
    description:
      "The right sourcing and logistics strategy to keep your cost efficient and quality high.",
    percent: 85,
  },
  {
    title: "Security",
    description:
      "Secure transactions, insured shipments and transparent communication at every step.",
    percent: 95,
  },
];

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Andi Nurmansyah N.M", role: "CEO & Director", photo: "/images/andi.jpeg" },
  {
    name: "Achmar Jihad S.Pd.I",
    role: "Commissioner",
    photo: "/images/WhatsApp-Image-2022-07-28-at-17.39.37.jpeg",
  },
  { name: "Hendrikwan Daluwu", role: "Human Resource Development", photo: "/images/iwan.jpeg" },
  { name: "Ahmad Wicaksono", role: "Product Manager", photo: "/images/4s.webp" },
  { name: "Rizqi Eka Aprilia", role: "Secretary", photo: "/images/kikiii.jpeg" },
  { name: "Sri Nurmita", role: "Administrator", photo: "/images/sri.jpeg" },
];

export type GalleryItem = {
  src: string;
  caption: string;
  span?: string;
};

// Real photos: office meetings, logistics fleet & port, factory & warehouse operations
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/logistics-port.jpg",
    caption: "Loading Process at Port",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/logistics-truck.jpg",
    caption: "Container Cars to the Warehouse",
  },
  {
    src: "/images/WhatsApp-Image-2022-07-28-at-16.42.45-1.jpeg",
    caption: "Business Meeting with Partners",
  },
  {
    src: "/images/di-pabrik-150x150.jpeg",
    caption: "At the Processing Factory",
  },
  {
    src: "/images/DI-GUDANG-COCOPEAT-150x150.jpeg",
    caption: "Cocopeat Warehouse",
  },
  {
    src: "/images/WhatsApp-Image-2022-07-11-at-21.49.52-300x300.jpeg",
    caption: "Product Oven Process",
  },
  {
    src: "/images/hasil-olah-pabrik-150x150.jpeg",
    caption: "Factory Processed Product",
  },
  {
    src: "/images/logistics-ship.jpg",
    caption: "Sailing to the Destination Country",
  },
  {
    src: "/images/WhatsApp-Image-2022-07-28-at-17.05.01.jpeg",
    caption: "Office Discussion",
  },
];

export const PRODUCT_CATEGORIES = [
  {
    slug: "coconut-derivative",
    label: "Coconut Derivative",
    description:
      "Cocopeat, copra, desiccated coconut, coconut milk & cream, coconut flour and palm sugar — processed from the tree of life.",
    image: "/images/COCOPEAT-150x150.jpeg",
  },
  {
    slug: "spices",
    label: "Spices",
    description:
      "The heritage of the spice islands: cardamom, cloves, pepper, vanilla, turmeric, ginger, tea and the finest Indonesian coffees.",
    image: "/images/WhatsApp-Image-2022-07-09-at-20.11.16-300x225.jpeg",
  },
  {
    slug: "fruits",
    label: "Fruits",
    description:
      "Fresh tropical fruits harvested at peak ripeness: mangosteen, salak, dragon fruit, avocado, durian, banana cavendish and more.",
    image: "/images/WhatsApp-Image-2022-07-09-at-20.00.05-150x150.jpeg",
  },
  {
    slug: "charcoal-briquettes",
    label: "Charcoal Briquettes",
    description:
      "Premium coconut charcoal briquettes for shisha and BBQ — long burning, odorless, 100% natural.",
    image: "/images/WhatsApp-Image-2022-07-30-at-10.07.35-150x150.jpeg",
  },
  {
    slug: "oil",
    label: "Oil",
    description:
      "RBD coconut oil, crude coconut oil and virgin coconut oil (VCO) with premium grade quality.",
    image: "/images/WhatsApp-Image-2022-07-30-at-16.05.24-150x150.jpeg",
  },
  {
    slug: "batubara",
    label: "Batubara (Coal)",
    description:
      "Indonesian thermal coal and anthracite for industrial energy and export — high calorific value, screened and ready to ship.",
    image: "/images/batubara.png",
  },
  {
    slug: "other-product",
    label: "Other Product",
    description:
      "Yellow corn, tapioca flour, palm broom stick, recycled HDPE/LDPE plastics and other quality commodities.",
    image: "/images/WhatsApp-Image-2022-07-09-at-23.07.21-150x150.jpeg",
  },
] as const;

export const STATS = [
  { value: "7", label: "Product Categories" },
  { value: "85+", label: "Product Variants" },
  { value: "2022", label: "Year Established" },
  { value: "100%", label: "Commitment" },
];

// ---------------------------------------------------------------------------
// Editable site content model (WordPress-Customizer-like).
//
// The constants above remain the hardcoded DEFAULTS. DEFAULT_SITE_CONTENT
// gathers them (plus the inline headings that used to live inside each
// section component) into one structured object the CMS can edit. The site
// reads the stored JSON from the DB and deep-merges it over these defaults,
// so the site renders identically to today even when the DB row is empty,
// and any field the CMS has not touched always falls back to its default.
// ---------------------------------------------------------------------------

export type StatItem = { value: string; label: string };
export type SlideItem = { src: string; alt: string };
export type CategoryItem = {
  slug: string;
  label: string;
  description: string;
  image: string;
};
export type CtaItem = { label: string; href: string };

export type SiteContent = {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    logo: string;
    phone: string;
    email: string;
    officeHours: string;
    address: { building: string; street: string };
  };
  navbar: { items: NavItem[] };
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    text: string;
    primaryCta: CtaItem;
    secondaryCta: CtaItem;
    badges: string[];
    slides: SlideItem[];
    stats: StatItem[];
  };
  about: {
    number: string;
    eyebrow: string;
    title: string;
    text: string;
    highlights: string[];
    primaryCta: CtaItem;
    secondaryCta: CtaItem;
    badge: { year: string; label: string };
    images: { main: string; secondary: string };
    vision: string;
    mission: string[];
  };
  marquee: { extraTags: string[] };
  products: { number: string; eyebrow: string; title: string; subtitle: string };
  process: {
    number: string;
    eyebrow: string;
    title: string;
    steps: ProcessStep[];
  };
  services: {
    number: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Service[];
  };
  whyUs: {
    number: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    badge: { title: string; caption: string };
    items: WhyChoose[];
  };
  gallery: {
    number: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  team: {
    number: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  contact: { number: string; eyebrow: string; title: string; subtitle: string };
  footer: {
    description: string;
    bottomTagline: string;
    columns: { title: string }[];
  };
  categories: CategoryItem[];
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    name: COMPANY.name,
    shortName: COMPANY.shortName,
    tagline: COMPANY.tagline,
    logo: "/images/LOGOOOOOOOOOOOOOO-1.png",
    phone: COMPANY.phone,
    email: COMPANY.email,
    officeHours: COMPANY.officeHours,
    address: { building: COMPANY.address.building, street: COMPANY.address.street },
  },
  navbar: { items: [...NAV_ITEMS] },
  hero: {
    eyebrow: "Trusted Indonesian Export Partner",
    title: "We take your business to",
    highlight: "next level",
    text: HERO_TEXT,
    primaryCta: { label: "Explore Products", href: "#products" },
    secondaryCta: { label: "Start Exporting", href: "#contact" },
    badges: ["Certified & Trusted", "100% Natural Products", "Worldwide Shipping"],
    slides: [...HERO_SLIDES],
    stats: [...STATS],
  },
  about: {
    number: "01",
    eyebrow: "About Us",
    title: "Bringing the Richness of Indonesia to the World Market",
    text: ABOUT_TEXT,
    highlights: [
      "Sourced directly from trusted local farmers",
      "International quality standards & certification",
      "Competitive pricing with transparent process",
      "Complete export documentation handled for you",
    ],
    primaryCta: { label: "Meet Our Team", href: "#team" },
    secondaryCta: { label: "See Our Gallery", href: "#gallery" },
    badge: { year: "2022", label: "Year Established" },
    images: { main: ABOUT_IMAGES.main, secondary: ABOUT_IMAGES.secondary },
    vision: VISION,
    mission: [...MISSION],
  },
  marquee: { extraTags: ["Worldwide Shipping", "Est. 2022"] },
  products: {
    number: "02",
    eyebrow: "Our Products",
    title: "Premium Indonesian Commodity Products",
    subtitle:
      "Seven categories of export-ready products, prepared carefully to meet the needs of importers from all over the world.",
  },
  process: {
    number: "03",
    eyebrow: "How We Work",
    title: "What services we provide to our customers business",
    steps: [...PROCESS_STEPS],
  },
  services: {
    number: "04",
    eyebrow: "Our Services",
    title: "Full Support from Sourcing to Shipping",
    subtitle:
      "We handle every step of your export journey so you can focus on growing your business.",
    items: [...SERVICES],
  },
  whyUs: {
    number: "05",
    eyebrow: "Why Us",
    title: "Your Reliable Partner for Exporting from Indonesia",
    subtitle:
      "We are committed to giving our best service in every shipment — a dedicated young team with deep experience in international trade of Indonesian natural products.",
    image: WHY_US_IMAGE,
    badge: {
      title: "Trusted by Global Partners",
      caption:
        "The trust of our partners is our achievement — transparent process from sourcing to shipping.",
    },
    items: [...WHY_CHOOSE],
  },
  gallery: {
    number: "06",
    eyebrow: "Gallery",
    title: "Moments from Our Export Journey",
    subtitle:
      "From meetings, factories and warehouses to the ports — real photos of our daily operations.",
    items: [...GALLERY_ITEMS],
  },
  team: {
    number: "07",
    eyebrow: "Team",
    title: "People Behind Every Successful Shipment",
    subtitle:
      "A dedicated team with deep experience in export operations, product quality and customer relations.",
    members: [...TEAM_MEMBERS],
  },
  contact: {
    number: "09",
    eyebrow: "Contact",
    title: "Let's Discuss Your Export Needs",
    subtitle:
      "Send us your inquiry and our export team will respond with product details, pricing and shipping options.",
  },
  footer: {
    description:
      "Exporting the finest Indonesian natural products to importers all over the world, from agriculture, plantations, animal husbandry and fisheries.",
    bottomTagline: "Export Indonesia — Quality Products from Tropical Country",
    columns: [{ title: "Quick Links" }, { title: "Products" }, { title: "Contact Us" }],
  },
  categories: [...PRODUCT_CATEGORIES] as CategoryItem[],
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * Recursively merge `override` over `base`. Arrays are replaced wholesale
 * (so the CMS controls list contents); objects are merged field-by-field so
 * new default fields added in future versions still appear for old stored
 * content; primitives are replaced when present.
 */
function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (isPlainObject(base)) {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    if (isPlainObject(override)) {
      for (const k of Object.keys(override)) {
        if (k in out) {
          out[k] = deepMerge(out[k], (override as Record<string, unknown>)[k]);
        } else {
          out[k] = (override as Record<string, unknown>)[k];
        }
      }
    }
    return out as T;
  }
  return override as T;
}

/** Merge stored CMS overrides over the hardcoded defaults. */
export function mergeSiteContent(overrides: unknown): SiteContent {
  return deepMerge(DEFAULT_SITE_CONTENT, overrides);
}
