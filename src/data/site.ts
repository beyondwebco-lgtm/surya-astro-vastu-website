/**
 * Centralized site configuration for SURYA ASTRO VASTU.
 * Update contact details, logo path, services, gallery images,
 * and brand copy from this single file.
 */

export const siteConfig = {
  businessName: "SURYA ASTRO VASTU",
  practitioner: "Chittoory Shanmukyeshu",
  established: "2019",
  experienceYears: "7",
  experienceText: "7 years of experience in Vastu and astrology",
  phoneDisplay: "+91 97050 60561",
  phoneHref: "tel:+919705060561",
  whatsappNumber: "919705060561",
  whatsappBaseUrl: "https://wa.me/919705060561",
  whatsappDefaultMessage:
    "Hello, I would like to know more about your Vastu and astrology services.",
  locationDisplay: "Yanam – 533464",
  locationFull: "Yanam – 533464, India",
  logoPath: "/images/surya-logo.png",
  practitionerPhotoPath: "/images/practitioner-office.jpeg",
  practitionerPhotoAlt:
    "Chittoory Shanmukyeshu at his Surya Astro Vastu consultation desk with a Vastu chakra chart",
  disclaimerNote: "Consultations are offered for personal guidance.",
};

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || siteConfig.whatsappDefaultMessage);
  return `${siteConfig.whatsappBaseUrl}?text=${text}`;
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export type ServiceIconKey =
  | "sun"
  | "compass"
  | "grid"
  | "hash"
  | "sparkles"
  | "hand";

export interface ServiceItem {
  id: string;
  name: string;
  icon: ServiceIconKey;
  description: string;
  highlights: string[];
  accentTag: string;
  whatsappMessage: string;
}

export const services: ServiceItem[] = [
  {
    id: "energy-vastu",
    name: "Energy Vastu",
    icon: "sun",
    accentTag: "Spatial Balance",
    description:
      "An approach focused on observing the overall atmosphere and directional flow of a living or working space to help create a calm, harmonious environment.",
    highlights: ["Home & workplace observation", "Energy flow guidance"],
    whatsappMessage:
      "Hello, I would like to enquire about Energy Vastu services.",
  },
  {
    id: "vedic-vastu",
    name: "Vedic Vastu",
    icon: "compass",
    accentTag: "Traditional Principles",
    description:
      "Guidance rooted in traditional Indian architectural principles that consider directions, room placement, and the natural elements in relation to your space.",
    highlights: ["Directional alignment", "Traditional layout insights"],
    whatsappMessage:
      "Hello, I would like to enquire about Vedic Vastu services.",
  },
  {
    id: "16-zones-vastu",
    name: "16 Zones Vastu",
    icon: "grid",
    accentTag: "Directional Zones",
    description:
      "A structured look at a property divided into sixteen directional zones, helping you understand how different areas relate to everyday functions and balance.",
    highlights: ["16-direction zoning overview", "Functional space review"],
    whatsappMessage:
      "Hello, I would like to enquire about 16 Zones Vastu services.",
  },
  {
    id: "numerology",
    name: "Numerology",
    icon: "hash",
    accentTag: "Numbers & Patterns",
    description:
      "Traditional study of numbers associated with dates and names, offered as a reflective lens for exploring personal tendencies and questions.",
    highlights: ["Date & name number study", "Personal reflection"],
    whatsappMessage:
      "Hello, I would like to enquire about Numerology services.",
  },
  {
    id: "kp-astrology",
    name: "KP Astrology",
    icon: "sparkles",
    accentTag: "Stellar Astrology",
    description:
      "Guidance drawing on the Krishnamurti Paddhati system of astrology, using planetary positions and sub-lords to explore life questions through a structured chart reading.",
    highlights: ["Birth chart exploration", "Traditional KP method"],
    whatsappMessage:
      "Hello, I would like to enquire about KP Astrology services.",
  },
  {
    id: "palmistry",
    name: "Palmistry",
    icon: "hand",
    accentTag: "Hastarekha",
    description:
      "A traditional practice of observing the lines, mounts, and shapes of the palm as part of personal, reflective guidance.",
    highlights: ["Palm line observation", "Traditional insights"],
    whatsappMessage:
      "Hello, I would like to enquire about Palmistry services.",
  },
];

export const whyChoosePoints = [
  {
    number: "01",
    title: "Established in 2019",
    description:
      "Serving visitors under the name Surya Astro Vastu since 2019 with a consistent focus on traditional guidance.",
  },
  {
    number: "02",
    title: "Seven Years of Experience",
    description:
      "Drawing on seven years of experience in Vastu and astrology to thoughtfully address your questions.",
  },
  {
    number: "03",
    title: "Multiple Services Under One Name",
    description:
      "Explore Energy Vastu, Vedic Vastu, 16 Zones Vastu, Numerology, KP Astrology, and Palmistry in one place.",
  },
  {
    number: "04",
    title: "Easy Enquiry on Phone & WhatsApp",
    description:
      "Reach out directly by phone or WhatsApp for a simple, straightforward way to ask about consultations.",
  },
] as const;

export const connectSteps = [
  {
    step: "1",
    title: "Contact us by phone or WhatsApp",
    description:
      "Use the call or WhatsApp button on this page to send a quick message or speak directly.",
  },
  {
    step: "2",
    title: "Share the service you are interested in",
    description:
      "Let us know whether you are enquiring about Vastu, Numerology, KP Astrology, or Palmistry.",
  },
  {
    step: "3",
    title: "Discuss the consultation details directly",
    description:
      "Connect directly with Chittoory Shanmukyeshu to discuss your questions and next steps.",
  },
] as const;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "consultation-desk",
    src: "/images/gallery/consultation-desk.jpeg",
    alt: "Chittoory Shanmukyeshu seated at his Surya Astro Vastu consultation desk with visitors and a Vastu chakra chart on the wall",
    title: "Consultation Space",
    caption: "Office setting with Vastu directional chart and floor plan.",
    featured: true,
  },
  {
    id: "office-visit",
    src: "/images/gallery/office-visit.jpeg",
    alt: "Visitors with Chittoory Shanmukyeshu inside the Surya Astro Vastu office next to a Vastu Shakti Chakra chart",
    title: "Office Interaction",
    caption: "A welcoming moment with visitors at the consultation office.",
  },
  {
    id: "vastu-event",
    src: "/images/gallery/vastu-event.jpeg",
    alt: "Chittoory Shanmukyeshu participating on stage during a Vastu gathering",
    title: "Vastu Event Gathering",
    caption: "Participation at a Vastu community event.",
  },
  {
    id: "workshop-group",
    src: "/images/gallery/workshop-group.jpeg",
    alt: "Group photograph of participants at a Vastu and astrology workshop",
    title: "Workshop Participants",
    caption: "Group moment from a Vastu and astrology workshop session.",
  },
  {
    id: "seminar-gathering",
    src: "/images/gallery/seminar-gathering.jpeg",
    alt: "Chittoory Shanmukyeshu at an astrology seminar gathering",
    title: "Seminar Session",
    caption: "Attending a traditional astrology seminar gathering.",
  },
  {
    id: "astrology-seminar",
    src: "/images/gallery/astrology-seminar.jpeg",
    alt: "Group photograph from an astrology seminar held at Mahati Auditorium",
    title: "Astrology Seminar",
    caption: "Moments captured at an astrology seminar gathering.",
  },
];
