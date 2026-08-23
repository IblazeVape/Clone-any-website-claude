import {
  Building2,
  Globe,
  Home,
  Package,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export const SITE_NAME = "Henderson Removals";
export const SITE_TAGLINE = "Moving made simple";
export const SITE_URL = "https://hendersonremovals.co.uk";
export const CONTACT_EMAIL = "info@hendersonremovals.co.uk";
export const CONTACT_PHONE = "0800 123 4567";
export const CONTACT_ADDRESS =
  "Unit 12, Henderson Industrial Estate, Birmingham, B12 0AB";

export type ServiceId =
  | "house-move"
  | "office-move"
  | "single-item"
  | "packing"
  | "storage"
  | "international";

export interface Service {
  id: ServiceId;
  title: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  includes: string[];
  priceFrom: string;
}

export const services: Service[] = [
  {
    id: "house-move",
    title: "House Moves",
    shortDescription: "Stress-free home removals across the UK.",
    description:
      "Whether you are moving from a studio flat or a five-bedroom family home, our experienced crews handle every detail with care. We protect floors and doorways, dismantle and reassemble furniture, and keep you updated throughout the day.",
    icon: Home,
    includes: [
      "Free home survey and written quote",
      "Fully trained, uniformed removal team",
      "Protective blankets and floor coverings",
      "Furniture dismantling and reassembly",
      "Goods in transit insurance included",
    ],
    priceFrom: "From £280",
  },
  {
    id: "office-move",
    title: "Office & Business Moves",
    shortDescription: "Minimal downtime for your business relocation.",
    description:
      "We plan office moves around your working hours, labelling workstations and IT equipment so your team can be back up and running quickly. From single offices to multi-floor relocations, we deliver on time and on budget.",
    icon: Building2,
    includes: [
      "Dedicated move coordinator",
      "Out-of-hours and weekend moves available",
      "Workstation labelling and floor plans",
      "Secure handling of IT equipment",
      "Waste disposal and crate hire options",
    ],
    priceFrom: "From £450",
  },
  {
    id: "single-item",
    title: "Single Items & Man with a Van",
    shortDescription: "Quick, affordable moves for one-off items.",
    description:
      "Need a sofa collected, a piano moved, or a marketplace purchase delivered? Our man-and-van service is perfect for smaller jobs. Same-day availability across most of the Midlands and nationwide by arrangement.",
    icon: Truck,
    includes: [
      "Flexible hourly or fixed-price quotes",
      "Two-person teams as standard",
      "Blankets and straps included",
      "Same-day slots where available",
      "Help loading and unloading",
    ],
    priceFrom: "From £80",
  },
  {
    id: "packing",
    title: "Packing & Unpacking Service",
    shortDescription: "Expert packing to keep your belongings safe.",
    description:
      "Our professional packers use quality materials and proven techniques to protect fragile items, artwork, and everyday essentials. We can pack your entire home, selected rooms, or just the kitchen — whatever you need.",
    icon: Package,
    includes: [
      "High-quality boxes and packing materials",
      "Specialist wrapping for fragile items",
      "Room-by-room labelling system",
      "Unpacking service at destination",
      "Wardrobe boxes and mattress covers",
    ],
    priceFrom: "From £150",
  },
  {
    id: "storage",
    title: "Storage Solutions",
    shortDescription: "Secure, flexible storage when you need it.",
    description:
      "Our modern storage facility offers clean, dry units with 24/7 CCTV monitoring. Whether you need short-term storage between exchange and completion or long-term space for business stock, we have flexible contracts to suit.",
    icon: Warehouse,
    includes: [
      "Climate-controlled units available",
      "24/7 CCTV and secure access",
      "Weekly or monthly billing options",
      "Collection and delivery service",
      "Fully insured stored goods",
    ],
    priceFrom: "From £25/week",
  },
  {
    id: "international",
    title: "European & International Moves",
    shortDescription: "Door-to-door moves across Europe and beyond.",
    description:
      "Relocating abroad? We manage the entire process from packing and customs documentation to delivery at your new address. Our network of trusted partners ensures your belongings arrive safely, wherever life takes you.",
    icon: Globe,
    includes: [
      "Full export wrapping and crating",
      "Customs documentation assistance",
      "Sea and road freight options",
      "Door-to-door delivery worldwide",
      "Dedicated international move manager",
    ],
    priceFrom: "From £1,200",
  },
];

export const stats = [
  { label: "1000+ moves completed", value: "1000+" },
  { label: "5★ average rating", value: "5★" },
  { label: "Same-day availability", value: "Same-day" },
  { label: "Fully insured", value: "Insured" },
];

export const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Birmingham",
    rating: 5,
    text: "Henderson Removals made our house move completely stress-free. The team arrived on time, handled our antique furniture with exceptional care, and even helped us rearrange things in the new place. Could not recommend them highly enough.",
  },
  {
    name: "James Patterson",
    location: "Coventry",
    rating: 5,
    text: "We used Henderson for our office relocation over a weekend. Everything was labelled, nothing was lost, and we were operational by Monday morning. Professional, efficient, and fairly priced.",
  },
  {
    name: "Emma Richardson",
    location: "Solihull",
    rating: 5,
    text: "I booked a man with a van for a single item move at short notice. They were friendly, careful with my delivery, and the price was exactly as quoted. Will definitely use again.",
  },
];

export const teamMembers = [
  {
    initials: "DH",
    name: "David Henderson",
    role: "Founder & Managing Director",
  },
  {
    initials: "LH",
    name: "Laura Henderson",
    role: "Operations Manager",
  },
  {
    initials: "MT",
    name: "Mark Thompson",
    role: "Senior Move Coordinator",
  },
];

export const values = [
  {
    title: "Reliability",
    description:
      "We turn up on time, every time. Your move date is our priority, and we communicate clearly if anything changes.",
  },
  {
    title: "Care",
    description:
      "Your belongings are treated as if they were our own. Protective materials and trained handlers come as standard.",
  },
  {
    title: "Transparency",
    description:
      "No hidden fees or surprise charges. You receive a detailed written quote before we start any work.",
  },
  {
    title: "Speed",
    description:
      "Efficient crews and smart planning mean your move is completed quickly without cutting corners on quality.",
  },
];

export const accreditations = [
  "Fully insured",
  "Trading Standards approved",
  "5★ rated",
];

export const storageFeatures = [
  "Climate controlled units",
  "24/7 CCTV monitoring",
  "Flexible contract lengths",
  "Fully insured storage",
  "Easy access by appointment",
];

export const storagePricing = [
  {
    size: "Small",
    description: "A few boxes or small furniture items",
    weekly: "£25",
    monthly: "£85",
  },
  {
    size: "Medium",
    description: "Contents of half a room",
    weekly: "£45",
    monthly: "£155",
  },
  {
    size: "Large",
    description: "Full room of furniture",
    weekly: "£75",
    monthly: "£260",
  },
  {
    size: "Extra Large",
    description: "Multiple rooms or business stock",
    weekly: "£120",
    monthly: "£420",
  },
];

export const galleryImages = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/seed/henderson-${i + 1}/${i % 3 === 0 ? 600 : 400}/${i % 3 === 0 ? 400 : i % 3 === 1 ? 600 : 500}`,
  alt: `Henderson Removals project photo ${i + 1}`,
  width: i % 3 === 0 ? 600 : 400,
  height: i % 3 === 0 ? 400 : i % 3 === 1 ? 600 : 500,
}));

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/storage", label: "Storage" },
  { href: "/contact", label: "Contact" },
];

export const footerServiceLinks = services.map((s) => ({
  href: `/services#${s.id}`,
  label: s.title,
}));

export const footerQuickLinks = [
  { href: "/quote", label: "Get a Quote" },
  { href: "/booking", label: "Book a Consultation" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
];

export const serviceLabels: Record<ServiceId, string> = {
  "house-move": "House Move",
  "office-move": "Office Move",
  "single-item": "Single Item / Man with a Van",
  packing: "Packing Service",
  storage: "Storage",
  international: "International Move",
};
