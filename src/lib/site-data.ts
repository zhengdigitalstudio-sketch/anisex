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
  { label: "Partnership", href: "#partners" },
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
  "Indonesia is one of the world's largest coal exporters, and PT. Anis Export Indonesia supplies thermal, coking and anthracite coal to importers worldwide — with consistent specifications, independent quality analysis, and complete export documentation for every shipment.";

export const ABOUT_TEXT =
  "We connect international buyers with Indonesia's coal resources. From mine to shipment, we handle quality control, specification sheets, sampling and export documentation so importers receive cargo that matches what was promised — on time, every time.";

export const VISION =
  "To be a reliable, detail-oriented Indonesian coal exporter — delivering consistent quality across thermal, coking and anthracite coal, and building long-term trust with importers worldwide.";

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

export type PartnerItem = {
  name: string;
  logo: string;
  photo: string;
  website: string;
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
    src: "/images/coal-thermal.png",
    caption: "Thermal Coal Stockpile",
  },
  {
    src: "/images/coal-coking.png",
    caption: "Coking Coal Quality Check",
  },
  {
    src: "/images/coal-anthracite.png",
    caption: "Anthracite Screening & Packing",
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
    slug: "thermal-coal",
    label: "Thermal Coal",
    description:
      "Indonesian thermal coal (sub-bituminous to bituminous) for power plants and industrial boilers — reliable calorific value, screened and ready to ship.",
    image: "/images/coal-thermal.png",
  },
  {
    slug: "coking-coal",
    label: "Coking Coal",
    description:
      "Metallurgical coking coal for steelmaking — high carbon and low impurities, suitable for coke production and blast furnaces.",
    image: "/images/coal-coking.png",
  },
  {
    slug: "anthracite-coal",
    label: "Anthracite Coal",
    description:
      "Premium anthracite — the highest rank of coal: hard, glossy and high-carbon, for industrial and metallurgical applications.",
    image: "/images/coal-anthracite.png",
  },
] as const;

export const STATS = [
  { value: "3", label: "Coal Categories" },
  { value: "Premium", label: "Indonesian Coal" },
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
  partners: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PartnerItem[];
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
    badges: ["Certified & Trusted", "Consistent Specifications", "Worldwide Shipping"],
    slides: [...HERO_SLIDES],
    stats: [...STATS],
  },
  about: {
    number: "01",
    eyebrow: "About Us",
    title: "Bringing Indonesia's Coal to the World Market",
    text: ABOUT_TEXT,
    highlights: [
      "Sourced directly from trusted Indonesian coal mines",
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
      "Three coal categories — thermal, coking, and anthracite — prepared carefully to meet the needs of industrial buyers and importers from all over the world.",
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
  // Partnership section. Starts empty on purpose: the section hides itself
  // until the CMS adds at least one partner, so the site looks exactly like
  // it did before this feature existed.
  partners: {
    eyebrow: "Partnership",
    title: "Our Trusted Partners",
    subtitle:
      "Companies and institutions we work with — from mining and shipping to logistics and port operations.",
    items: [],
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
/**
 * Blog sudah dihapus dari situs (section-nya tidak ada lagi), tapi tab CMS
 * admin yang masih terbuka dengan draft lama bisa menyimpan item "Blog"
 * kembali ke navbar — dan footer ikut merender list yang sama. Bersihkan
 * item berbau blog di satu titik kunci ini dan pastikan link Partnership
 * ke section #partners selalu ada, urut setelah Team / sebelum Contact.
 */
export function sanitizeNavItems(items: NavItem[]): NavItem[] {
  const base = Array.isArray(items) ? items : [];
  const kept = base.filter(
    (it) =>
      !/blog/i.test(String(it?.label ?? "")) && !/^#blog$/i.test(String(it?.href ?? ""))
  );
  const hasPartnership = kept.some((it) => /^#partners$/i.test(String(it?.href ?? "")));
  if (!hasPartnership) {
    const idx = kept.findIndex((it) => /^#contact$/i.test(String(it?.href ?? "")));
    kept.splice(idx === -1 ? kept.length : idx, 0, { label: "Partnership", href: "#partners" });
  }
  return kept;
}

export function mergeSiteContent(overrides: unknown): SiteContent {
  const merged = deepMerge(DEFAULT_SITE_CONTENT, overrides);
  merged.navbar.items = sanitizeNavItems(merged.navbar.items);
  return merged;
}
