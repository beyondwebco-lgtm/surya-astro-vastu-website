/**
 * Centralized site configuration for SURYA ASTRO VASTU.
 * Update contact details, logo path, services, gallery sections,
 * and brand copy from this single file.
 */

export const siteConfig = {
  businessName: "SURYA ASTRO VASTU",
  practitioner: "Chittoory Shanmukyeshu",
  established: "2019",
  experienceYears: "7",
  experienceText: "7 years of experience in Vastu and astrology",
  phoneDisplay: "+91 78310 39456",
  phoneHref: "tel:+917831039456",
  whatsappNumber: "917831039456",
  whatsappBaseUrl: "https://wa.me/917831039456",
  whatsappDefaultMessage:
    "Hello, I would like to know more about your Vastu and astrology services.",
  locationDisplay: "Yanam – 533464",
  locationFull: "Yanam – 533464, India",
  logoPath: "/images/surya-logo.png",
  practitionerPhotoPath:
    "/images/about/surya-astro-vastu-astrology-classroom-group-session.jpeg",
  practitionerPhotoAlt:
    "Chittoory Shanmukyeshu during an astrology and Vastu classroom session at Surya Astro Vastu",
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

export type GalleryCategoryId = "consultations" | "awards" | "seminars";

export interface GallerySectionGroup {
  id: GalleryCategoryId;
  title: string;
  subtitle: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export const gallerySections: GallerySectionGroup[] = [
  {
    id: "consultations",
    title: "Office & Client Consultations",
    subtitle:
      "Inside the consultation room with Vastu charts, visitors, and group sessions.",
  },
  {
    id: "awards",
    title: "Awards & Recognitions",
    subtitle:
      "Stage presentations, certificate moments, and astrology award gatherings.",
  },
  {
    id: "seminars",
    title: "Seminars & Group Workshops",
    subtitle:
      "Community participation and group portraits from Vastu and astrology seminars.",
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  certificateType: string;
  issuer: string;
  recipientName: string;
  dateLabel?: string;
  pdfUrl: string;
  alt: string;
}

/**
 * Five PDF certificates copied untouched into /public/certificates/
 * with URL-friendly filenames. Titles, issuers, recipient names, and dates
 * match the text printed on each document.
 */
export const certificates: CertificateItem[] = [
  {
    id: "mega-vastu-yatra",
    title: "Mega Vastu Yatra",
    certificateType: "Certificate of Completion",
    issuer: "Occult King (Arihant Raaj)",
    recipientName: "CHITTOORY SHANMUKYESU",
    dateLabel: "31 May 2026",
    pdfUrl: "/certificates/mega-vastu-yatra-occult-king.pdf",
    alt: "Mega Vastu Yatra Certificate of Completion issued by Occult King",
  },
  {
    id: "palmistry-advance-course",
    title: "Palmistry Advance Course",
    certificateType: "Certificate of Completion",
    issuer: "THE PRROPHECY™ (Dr. Debdut Choudhary)",
    recipientName: "Chittoory shanmukyeshu",
    dateLabel: "October 2026",
    pdfUrl: "/certificates/palmistry-advance-course-the-prrophecy.pdf",
    alt: "Palmistry Advance Course Certificate of Completion issued by THE PRROPHECY",
  },
  {
    id: "advance-numerology-mentorship",
    title: "Advance Numerology Mentorship Program",
    certificateType: "Certificate of Completion",
    issuer: "Occult Gurukul (Astro Arun Pandit)",
    recipientName: "CHITTOORY YESU BABU",
    pdfUrl:
      "/certificates/advance-numerology-mentorship-program-occult-gurukul.pdf",
    alt: "Advance Numerology Mentorship Program Certificate of Completion issued by Occult Gurukul",
  },
  {
    id: "vastu-advance-course",
    title: "Vastu Advance Course",
    certificateType: "Certificate of Completion",
    issuer: "Vastu Shikhar (Acharya Pankaj Kumar)",
    recipientName: "Chittoory yesu babu",
    dateLabel: "29 Feb 2024",
    pdfUrl: "/certificates/vastu-advance-course-vastu-shikhar.pdf",
    alt: "Vastu Advance Course Certificate of Completion issued by Vastu Shikhar",
  },
  {
    id: "pendulum-dowsing-course",
    title: "Pendulum Dowsing Course",
    certificateType: "Certificate of Appreciation",
    issuer: "Suryanshm School of Astrology, Pathankot",
    recipientName: "Chittoory Yesu Babu",
    dateLabel: "2023",
    pdfUrl:
      "/certificates/pendulum-dowsing-course-suryanshm-school-of-astrology.pdf",
    alt: "Pendulum Dowsing Course Certificate of Appreciation issued by Suryanshm School of Astrology",
  },
];

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductItem {
  id: string;
  name: string;
  images: ProductImage[];
  whatsappMessage: string;
}

export type ProductCategoryId = "vastu-items" | "gemstones" | "bracelets";

export interface GemstoneSwatchItem {
  id: string;
  name: string;
  indianName: string;
  teName: string;
  gradient: string;
  ringColor: string;
  whatsappMessage: string;
}

export interface BraceletSwatchItem {
  id: string;
  name: string;
  teName: string;
  beadColors: string[];
  whatsappMessage: string;
}

export const gemstoneItems: GemstoneSwatchItem[] = [
  {
    id: "ruby-manik",
    name: "Ruby",
    indianName: "Manik",
    teName: "మాణిక్యం (Ruby)",
    gradient: "radial-gradient(circle at 35% 30%, #ff5c8a, #c8083b 55%, #6e001f)",
    ringColor: "#c8083b",
    whatsappMessage: "Hello, I would like to enquire about Ruby (Manik) gemstone.",
  },
  {
    id: "pearl-moti",
    name: "Pearl",
    indianName: "Moti",
    teName: "ముత్యం (Pearl)",
    gradient: "radial-gradient(circle at 35% 30%, #ffffff, #f2e8eb 58%, #d4c3c8)",
    ringColor: "#c9b5bb",
    whatsappMessage: "Hello, I would like to enquire about Pearl (Moti) gemstone.",
  },
  {
    id: "red-coral-moonga",
    name: "Red Coral",
    indianName: "Moonga",
    teName: "పగడం (Red Coral)",
    gradient: "radial-gradient(circle at 35% 30%, #ff794d, #e03c14 58%, #991f00)",
    ringColor: "#e03c14",
    whatsappMessage:
      "Hello, I would like to enquire about Red Coral (Moonga) gemstone.",
  },
  {
    id: "yellow-sapphire-pukhraj",
    name: "Yellow Sapphire",
    indianName: "Pukhraj",
    teName: "పుష్యరాగం (Yellow Sapphire)",
    gradient: "radial-gradient(circle at 35% 30%, #fff0a8, #eab308 55%, #9a6700)",
    ringColor: "#d99b06",
    whatsappMessage:
      "Hello, I would like to enquire about Yellow Sapphire (Pukhraj) gemstone.",
  },
  {
    id: "blue-sapphire-neelam",
    name: "Blue Sapphire",
    indianName: "Neelam",
    teName: "నీలం (Blue Sapphire)",
    gradient: "radial-gradient(circle at 35% 30%, #60a5fa, #1d4ed8 56%, #0f1f66)",
    ringColor: "#1d4ed8",
    whatsappMessage:
      "Hello, I would like to enquire about Blue Sapphire (Neelam) gemstone.",
  },
  {
    id: "emerald-panna",
    name: "Emerald",
    indianName: "Panna",
    teName: "పచ్చ (Emerald)",
    gradient: "radial-gradient(circle at 35% 30%, #6ee7b7, #059669 56%, #064e3b)",
    ringColor: "#059669",
    whatsappMessage:
      "Hello, I would like to enquire about Emerald (Panna) gemstone.",
  },
  {
    id: "opal-dudhiya",
    name: "Opal",
    indianName: "Dudhiya Pathar",
    teName: "ఓపల్ (Opal)",
    gradient:
      "radial-gradient(circle at 35% 30%, #ffffff, #e9f5f0 42%, #fde8f3 70%, #d9e6f2)",
    ringColor: "#b8c7d4",
    whatsappMessage:
      "Hello, I would like to enquire about Opal (Dudhiya Pathar) gemstone.",
  },
  {
    id: "hessonite-gomed",
    name: "Hessonite",
    indianName: "Gomed",
    teName: "గోమేధికం (Hessonite)",
    gradient: "radial-gradient(circle at 35% 30%, #fbbf24, #b45309 58%, #5c2402)",
    ringColor: "#b45309",
    whatsappMessage:
      "Hello, I would like to enquire about Hessonite (Gomed) gemstone.",
  },
  {
    id: "cats-eye-lehsuniya",
    name: "Cat's Eye",
    indianName: "Lehsuniya",
    teName: "వైడూర్యం (Cat's Eye)",
    gradient:
      "linear-gradient(105deg, #6b6324 0%, #c9bd4a 45%, #fff9b0 50%, #c9bd4a 55%, #5c541d 100%)",
    ringColor: "#9c912d",
    whatsappMessage:
      "Hello, I would like to enquire about Cat's Eye (Lehsuniya) gemstone.",
  },
];

export const braceletItems: BraceletSwatchItem[] = [
  {
    id: "pyrite-bracelet",
    name: "Pyrite Bracelet",
    teName: "పైరైట్ బ్రాస్‌లెట్",
    beadColors: ["#9c8f6e", "#6d6349", "#b5a681"],
    whatsappMessage: "Hello, I would like to enquire about the Pyrite Bracelet.",
  },
  {
    id: "dhan-yog-bracelet",
    name: "Dhan Yog Bracelet",
    teName: "ధన యోగ బ్రాస్‌లెట్",
    beadColors: ["#1b5e43", "#7bc49d", "#c69a44", "#f1ede2"],
    whatsappMessage:
      "Hello, I would like to enquire about the Dhan Yog Bracelet.",
  },
  {
    id: "citrine-bracelet",
    name: "Citrine Bracelet",
    teName: "సిట్రిన్ బ్రాస్‌లెట్",
    beadColors: ["#f7d774", "#e0a12d", "#f5ebd1"],
    whatsappMessage:
      "Hello, I would like to enquire about the Citrine Bracelet.",
  },
  {
    id: "sunstone-bracelet",
    name: "Sunstone Bracelet",
    teName: "సన్‌స్టోన్ బ్రాస్‌లెట్",
    beadColors: ["#c45b28", "#9c3e18", "#df7a42"],
    whatsappMessage:
      "Hello, I would like to enquire about the Sunstone Bracelet.",
  },
  {
    id: "cats-eye-bracelet",
    name: "Cat's Eye Bracelet",
    teName: "వైడూర్య బ్రాస్‌లెట్",
    beadColors: ["#d4a64a", "#a37824", "#e8c87a"],
    whatsappMessage:
      "Hello, I would like to enquire about the Cat's Eye Bracelet.",
  },
  {
    id: "mother-of-pearl-bracelet",
    name: "Mother of Pearl Bracelet",
    teName: "మదర్ ఆఫ్ పెర్ల్ బ్రాస్‌లెట్",
    beadColors: ["#ffffff", "#f0e8e4", "#e0d7d2"],
    whatsappMessage:
      "Hello, I would like to enquire about the Mother of Pearl Bracelet.",
  },
  {
    id: "amethyst-bracelet",
    name: "Amethyst Bracelet",
    teName: "అమెథిస్ట్ బ్రాస్‌లెట్",
    beadColors: ["#8b42a6", "#64267a", "#ab66c4"],
    whatsappMessage:
      "Hello, I would like to enquire about the Amethyst Bracelet.",
  },
  {
    id: "green-aventurine-bracelet",
    name: "Green Aventurine Bracelet",
    teName: "గ్రీన్ అవెంచురిన్ బ్రాస్‌లెట్",
    beadColors: ["#3f9d60", "#2d7c49", "#69ba85"],
    whatsappMessage:
      "Hello, I would like to enquire about the Green Aventurine Bracelet.",
  },
  {
    id: "rose-quartz-bracelet",
    name: "Rose Quartz Bracelet",
    teName: "రోజ్ క్వార్ట్జ్ బ్రాస్‌లెట్",
    beadColors: ["#f7b5c9", "#eba0b6", "#fbd2df"],
    whatsappMessage:
      "Hello, I would like to enquire about the Rose Quartz Bracelet.",
  },
];

export const vastuProducts: ProductItem[] = [
  {
    id: "brahmasthana-yantra",
    name: "Brahmasthana Yantra",
    images: [
      {
        src: "/images/products/brahmasthana-yantra-marble.jpg",
        alt: "Golden Brahmasthana Vastu Yantra with pyramid design on marble",
        label: "Marble view",
      },
      {
        src: "/images/products/brahmasthana-yantra-plate.jpg",
        alt: "Vastu Purusha Mandala Brahmasthana Yantra plate with golden pyramids",
        label: "Mandala plate",
      },
    ],
    whatsappMessage:
      "Hello, I would like to enquire about the Brahmasthana Yantra.",
  },
  {
    id: "shankuvu",
    name: "Shankuvu",
    images: [
      {
        src: "/images/products/shankuvu-wood-trio.jpg",
        alt: "Three polished wooden Vastu Shankuvu pieces",
        label: "Wooden Shankuvu",
      },
    ],
    whatsappMessage: "Hello, I would like to enquire about Shankuvu.",
  },
  {
    id: "gemstones",
    name: "Gemstones",
    images: [
      {
        src: "/images/products/gemstones-collection.jpg",
        alt: "Assorted faceted astrology gemstones collection",
        label: "Collection view",
      },
      {
        src: "/images/products/gemstones-assortment.jpg",
        alt: "Variety of polished natural-style gemstones",
        label: "Assorted view",
      },
    ],
    whatsappMessage: "Hello, I would like to enquire about Gemstones.",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "astrology-classroom-group-session",
    category: "consultations",
    src: "/images/gallery/consultations/surya-astro-vastu-astrology-classroom-group-session.jpeg",
    alt: "Surya Astro Vastu astrology classroom and consultation group session with Vastu chakra chart",
    title: "Astrology Classroom & Group Session",
    caption:
      "Seated at the consultation desk with visitors, charts, and a Vastu directional board.",
  },
  {
    id: "client-group-with-consultant",
    category: "consultations",
    src: "/images/gallery/consultations/surya-astro-vastu-client-group-with-astrology-consultant.jpeg",
    alt: "Client group with Chittoory Shanmukyeshu at the Surya Astro Vastu consultation office",
    title: "Client Group Visit & Felicitation",
    caption:
      "A warm moment with visiting clients at the consultation office next to the Vastu chart.",
  },
  {
    id: "vastu-award-stage-presentation",
    category: "awards",
    src: "/images/gallery/awards/surya-astro-vastu-vastu-award-stage-presentation-02.jpeg",
    alt: "Vastu award stage presentation featuring Chittoory Shanmukyeshu",
    title: "Vastu Award Stage Presentation",
    caption: "Stage recognition captured during a Vastu gathering.",
  },
  {
    id: "certificate-award-presentation",
    category: "awards",
    src: "/images/gallery/awards/surya-astro-vastu-certificate-award-presentation.jpeg",
    alt: "Certificate presentation moment with Chittoory Shanmukyeshu at an astrology event",
    title: "Certificate Presentation",
    caption: "Receiving a certificate during a seminar event.",
  },
  {
    id: "pradhanotsava-astrology-award-ceremony",
    category: "awards",
    src: "/images/gallery/awards/surya-astro-vastu-pradhanotsava-astrology-award-ceremony.jpeg",
    alt: "Award Pradanotsava Ceremony and Astrology Seminar gathering at Mahati Auditorium, Tirumala Tirupati Devasthanams",
    title: "Pradhanotsava Astrology Award Ceremony",
    caption:
      "Award Pradanotsava Ceremony & Astrology Seminar, Mahati Auditorium, Tirumala Tirupati Devasthanams (11 Dec 2024).",
    objectPosition: "50% 30%",
  },
  {
    id: "seminar-group-portrait-wide",
    category: "seminars",
    src: "/images/gallery/seminars/surya-astro-vastu-seminar-group-portrait-wide.jpeg",
    alt: "Wide group portrait of participants at a Vastu and astrology seminar",
    title: "Seminar Group Portrait",
    caption:
      "A lively wide group portrait with participants from a Vastu and astrology seminar.",
  },
  {
    id: "seminar-group-portrait-01",
    category: "seminars",
    src: "/images/gallery/seminars/surya-astro-vastu-seminar-group-portrait-01.jpeg",
    alt: "Participants posing together at a Surya Astro Vastu seminar session",
    title: "Workshop & Seminar Gathering",
    caption:
      "Participants gathered together during a Vastu and astrology seminar session.",
  },
];
