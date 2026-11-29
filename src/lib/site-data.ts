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
    slug: "other-product",
    label: "Other Product",
    description:
      "Yellow corn, tapioca flour, palm broom stick, recycled HDPE/LDPE plastics and other quality commodities.",
    image: "/images/WhatsApp-Image-2022-07-09-at-23.07.21-150x150.jpeg",
  },
] as const;

export const STATS = [
  { value: "6", label: "Product Categories" },
  { value: "85+", label: "Product Variants" },
  { value: "2022", label: "Year Established" },
  { value: "100%", label: "Commitment" },
];
