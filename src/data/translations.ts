/**
 * Editable English & Telugu translations for SURYA ASTRO VASTU.
 * NOTE: Telugu copy should be reviewed by a fluent Telugu speaker
 * before final production publishing.
 * Business name ("SURYA ASTRO VASTU") and practitioner name
 * ("Chittoory Shanmukyeshu") are kept consistent in both languages.
 */

export type Language = "en" | "te";

export interface TranslationContent {
  nav: {
    home: string;
    about: string;
    certificates: string;
    services: string;
    gallery: string;
    faq: string;
    contact: string;
    bookCta: string;
    skipToContent: string;
  };
  hero: {
    sinceBadge: string;
    headingLine1: string;
    headingHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    emblemCaption: string;
  };
  marquee: string[];
  about: {
    eyebrow: string;
    heading: string;
    body: string;
    establishedLabel: string;
    sinceValue: string;
    experienceValue: string;
    experienceLabel: string;
    locationPrefix: string;
    cta: string;
    photoCaptionRole: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    enquireBtn: string;
    items: Record<
      string,
      {
        name: string;
        tag: string;
        description: string;
        highlights: string[];
      }
    >;
  };
  products: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    enquireBtn: string;
    note: string;
    tabs: {
      all: string;
      vastuItems: string;
      gemstones: string;
      bracelets: string;
    };
    subheadings: {
      vastuItems: { title: string; subtitle: string };
      gemstones: { title: string; subtitle: string };
      bracelets: { title: string; subtitle: string };
    };
    representativeLabel: string;
    items: Record<
      string,
      {
        name: string;
        tag: string;
        description: string;
      }
    >;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    yearsSuffix: string;
    servicesSuffix: string;
    points: {
      badge: string;
      title: string;
      description: string;
      countTo?: number;
      suffix?: string;
    }[];
  };
  steps: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  picker: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    topicPrompt: string;
    suggestedLabel: string;
    changeServiceLabel: string;
    disclaimer: string;
    cta: string;
    topics: {
      id: string;
      label: string;
      suggestedServiceId: string;
      note: string;
    }[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allPhotos: string;
    photoSingular: string;
    photoPlural: string;
    sections: Record<string, { title: string; subtitle: string }>;
    items: Record<string, { title: string; caption: string }>;
  };
  certificates: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    issuerLabel: string;
    recipientLabel: string;
    dateLabel: string;
    viewBtn: string;
    pdfLabel: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    practitionerLabel: string;
    locationLabel: string;
    phoneLabel: string;
    callBtn: string;
    whatsappBtn: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    serviceLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    formNote: string;
    nameRequired: string;
  };
  footer: {
    description: string;
    navHeading: string;
    servicesHeading: string;
    contactHeading: string;
    disclaimer: string;
    rights: string;
  };
  welcomePopup: {
    badge: string;
    title: string;
    subtitle: string;
    namePlaceholder: string;
    serviceLabel: string;
    whatsappBtn: string;
    callBtn: string;
    closeLabel: string;
  };
  floating: {
    whatsapp: string;
    call: string;
    regionLabel: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      certificates: "Certificates",
      services: "Services",
      gallery: "Gallery",
      faq: "FAQ",
      contact: "Contact",
      bookCta: "Book a Consultation",
      skipToContent: "Skip to main content",
    },
    hero: {
      sinceBadge: "Since 2019",
      headingLine1: "Find Harmony and Clarity with",
      headingHighlight: "Vastu & Astrology",
      subtitle:
        "Explore personalised guidance in Vastu, astrology, numerology and palmistry with Surya Astro Vastu.",
      primaryCta: "Book a Consultation",
      secondaryCta: "Explore Services",
      emblemCaption: "Traditional Guidance · Yanam – 533464",
    },
    marquee: [
      "Energy Vastu",
      "Vedic Vastu",
      "16 Zones Vastu",
      "Numerology",
      "KP Astrology",
      "Palmistry",
    ],
    about: {
      eyebrow: "About the Consultancy",
      heading: "Meet Chittoory Shanmukyeshu",
      body: "Surya Astro Vastu offers guidance in Vastu, astrology, numerology and palmistry. With seven years of experience in Vastu and astrology, Chittoory Shanmukyeshu helps clients explore traditional approaches to their spaces and personal questions.",
      establishedLabel: "Established",
      sinceValue: "Since 2019",
      experienceValue: "7 Years",
      experienceLabel: "Vastu & Astrology Experience",
      locationPrefix: "Based in",
      cta: "Enquire on WhatsApp",
      photoCaptionRole: "Consultation Office · Est. 2019",
    },
    services: {
      eyebrow: "Traditional Guidance",
      heading: "Our Services",
      subtitle:
        "Six traditional areas of Vastu and astrology offered for thoughtful, personal guidance.",
      enquireBtn: "Enquire Now",
      items: {
        "energy-vastu": {
          name: "Energy Vastu",
          tag: "Spatial Balance",
          description:
            "An approach focused on observing the overall atmosphere and directional flow of a living or working space to help create a calm, harmonious environment.",
          highlights: ["Home & workplace observation", "Energy flow guidance"],
        },
        "vedic-vastu": {
          name: "Vedic Vastu",
          tag: "Traditional Principles",
          description:
            "Guidance rooted in traditional Indian architectural principles that consider directions, room placement, and the natural elements in relation to your space.",
          highlights: ["Directional alignment", "Traditional layout insights"],
        },
        "16-zones-vastu": {
          name: "16 Zones Vastu",
          tag: "Directional Zones",
          description:
            "A structured look at a property divided into sixteen directional zones, helping you understand how different areas relate to everyday functions and balance.",
          highlights: ["16-direction zoning overview", "Functional space review"],
        },
        numerology: {
          name: "Numerology",
          tag: "Numbers & Patterns",
          description:
            "Traditional study of numbers associated with dates and names, offered as a reflective lens for exploring personal tendencies and questions.",
          highlights: ["Date & name number study", "Personal reflection"],
        },
        "kp-astrology": {
          name: "KP Astrology",
          tag: "Stellar Astrology",
          description:
            "Guidance drawing on the Krishnamurti Paddhati system of astrology, using planetary positions and sub-lords to explore life questions through a structured chart reading.",
          highlights: ["Birth chart exploration", "Traditional KP method"],
        },
        palmistry: {
          name: "Palmistry",
          tag: "Hastarekha",
          description:
            "A traditional practice of observing the lines, mounts, and shapes of the palm as part of personal, reflective guidance.",
          highlights: ["Palm line observation", "Traditional insights"],
        },
      },
    },
    products: {
      eyebrow: "Traditional Collection",
      heading: "Vastu Items, Gemstones & Bracelets",
      subtitle:
        "Browse by category below. Enquire directly on WhatsApp for availability, consultation guidance, and details.",
      enquireBtn: "Enquire on WhatsApp",
      note: "Visual color swatches are shown for gemstones and bracelets until individual client photos are added. Contact us directly for availability and guidance.",
      tabs: {
        all: "All Categories",
        vastuItems: "Vastu Items",
        gemstones: "Gemstones",
        bracelets: "Crystal Bracelets",
      },
      subheadings: {
        vastuItems: {
          title: "Vastu Items",
          subtitle: "Traditional Brahmasthana Yantra, Shankuvu, and assorted gemstone references.",
        },
        gemstones: {
          title: "Gemstones (Navratna & Upratna)",
          subtitle: "Nine traditional stones discussed during personal astrology consultations.",
        },
        bracelets: {
          title: "Crystal Bracelets",
          subtitle: "Beaded crystal bracelet options available on enquiry.",
        },
      },
      representativeLabel: "Colour reference",
      items: {
        "brahmasthana-yantra": {
          name: "Brahmasthana Yantra",
          tag: "Vastu Yantra",
          description:
            "A traditional golden-finish Vastu Purusha Mandala yantra with pyramid detailing, commonly explored for home, office, or temple placement.",
        },
        shankuvu: {
          name: "Shankuvu",
          tag: "Wooden Vastu Item",
          description:
            "Hand-finished wooden Vastu Shankuvu used in traditional site and foundation practices. Enquire directly for sizing and details.",
        },
        gemstones: {
          name: "Gemstones",
          tag: "Astrology",
          description:
            "A range of traditional gemstones discussed as part of personal astrology consultations. Enquire directly for options and guidance.",
        },
      },
    },
    whyChoose: {
      eyebrow: "Our Foundation",
      heading: "Why Choose Surya Astro Vastu",
      yearsSuffix: " years",
      servicesSuffix: " services",
      points: [
        {
          badge: "2019",
          title: "Established in 2019",
          description:
            "Serving visitors under the name Surya Astro Vastu since 2019 with a consistent focus on traditional guidance.",
        },
        {
          badge: "7",
          title: "7 Years of Experience",
          description:
            "Drawing on seven years of experience in Vastu and astrology to thoughtfully address your questions.",
          countTo: 7,
          suffix: " years",
        },
        {
          badge: "6",
          title: "Six Available Services",
          description:
            "Explore Energy Vastu, Vedic Vastu, 16 Zones Vastu, Numerology, KP Astrology, and Palmistry in one place.",
          countTo: 6,
          suffix: " services",
        },
        {
          badge: "Call",
          title: "Phone & WhatsApp Contact",
          description:
            "Reach out directly by phone or WhatsApp for a simple, straightforward way to enquire about consultations.",
        },
      ],
    },
    steps: {
      eyebrow: "Simple Process",
      heading: "Consultation Steps",
      subtitle: "Three straightforward steps to enquire about a consultation.",
      items: [
        {
          number: "1",
          title: "Contact us",
          description:
            "Call or send a message on WhatsApp to begin your enquiry.",
        },
        {
          number: "2",
          title: "Share the service you are interested in",
          description:
            "Let us know whether you would like to discuss Vastu, Numerology, KP Astrology, or Palmistry.",
        },
        {
          number: "3",
          title: "Discuss the consultation details",
          description:
            "Speak directly with Chittoory Shanmukyeshu regarding your questions and next steps.",
        },
      ],
    },
    picker: {
      eyebrow: "Service Finder",
      heading: "What Do You Need?",
      subtitle:
        "Choose a topic below to see a general starting point, or pick any service you prefer.",
      topicPrompt: "Select a topic",
      suggestedLabel: "Suggested starting point",
      changeServiceLabel: "Change service",
      disclaimer:
        "Suggestions are general starting points only and can be discussed directly during your enquiry.",
      cta: "Discuss on WhatsApp",
      topics: [
        {
          id: "home",
          label: "Home",
          suggestedServiceId: "vedic-vastu",
          note: "Many visitors exploring residential spaces begin with Vedic Vastu, Energy Vastu, or 16 Zones Vastu.",
        },
        {
          id: "business",
          label: "Business",
          suggestedServiceId: "16-zones-vastu",
          note: "Workplace and commercial enquiries often begin with 16 Zones Vastu or Energy Vastu.",
        },
        {
          id: "marriage",
          label: "Marriage",
          suggestedServiceId: "kp-astrology",
          note: "Personal relationship and family questions are commonly explored through KP Astrology.",
        },
        {
          id: "career",
          label: "Career",
          suggestedServiceId: "numerology",
          note: "Career-related reflection may begin with Numerology, KP Astrology, or Palmistry.",
        },
      ],
    },
    gallery: {
      eyebrow: "Moments & Highlights",
      heading: "Photo Gallery",
      subtitle:
        "Photographs shared from consultations, award recognitions, and astrology & Vastu seminars.",
      allPhotos: "All Photos",
      photoSingular: "Photo",
      photoPlural: "Photos",
      sections: {
        consultations: {
          title: "Office & Client Consultations",
          subtitle:
            "Inside the consultation room with Vastu charts, visitors, and group sessions.",
        },
        awards: {
          title: "Awards & Recognitions",
          subtitle:
            "Stage presentations, certificate moments, and astrology award gatherings.",
        },
        seminars: {
          title: "Seminars & Group Workshops",
          subtitle:
            "Community participation and group portraits from Vastu and astrology seminars.",
        },
      },
      items: {
        "astrology-classroom-group-session": {
          title: "Astrology Classroom & Group Session",
          caption:
            "Seated at the consultation desk with visitors, charts, and a Vastu directional board.",
        },
        "client-group-with-consultant": {
          title: "Client Group Visit & Felicitation",
          caption:
            "A warm moment with visiting clients at the consultation office next to the Vastu chart.",
        },
        "vastu-award-stage-presentation": {
          title: "Vastu Award Stage Presentation",
          caption: "Stage recognition captured during a Vastu gathering.",
        },
        "certificate-award-presentation": {
          title: "Certificate Presentation",
          caption: "Receiving a certificate during a seminar event.",
        },
        "pradhanotsava-astrology-award-ceremony": {
          title: "Pradhanotsava Astrology Award Ceremony",
          caption:
            "Award Pradanotsava Ceremony & Astrology Seminar, Mahati Auditorium, Tirumala Tirupati Devasthanams (11 Dec 2024).",
        },
        "seminar-group-portrait-wide": {
          title: "Seminar Group Portrait",
          caption:
            "A wide group portrait with participants from a Vastu and astrology seminar.",
        },
        "seminar-group-portrait-01": {
          title: "Workshop & Seminar Gathering",
          caption:
            "Participants gathered together during a Vastu and astrology seminar session.",
        },
      },
    },
    certificates: {
      eyebrow: "Training Records",
      heading: "Certificates & Training",
      subtitle:
        "Provided course and training certificates. Details below reflect the text printed on each PDF document.",
      issuerLabel: "Issued by",
      recipientLabel: "Name on certificate",
      dateLabel: "Date",
      viewBtn: "View Certificate",
      pdfLabel: "PDF Document",
    },
    faq: {
      eyebrow: "Helpful Information",
      heading: "Frequently Asked Questions",
      subtitle: "Answers to common questions before reaching out.",
      items: [
        {
          q: "What services do you offer?",
          a: "Surya Astro Vastu offers guidance in Energy Vastu, Vedic Vastu, 16 Zones Vastu, Numerology, KP Astrology, and Palmistry.",
        },
        {
          q: "How can I book a consultation?",
          a: "You can reach out directly by calling +91 78310 39456 or sending a message on WhatsApp using any button on this website.",
        },
        {
          q: "What are the consultation fees?",
          a: "Please contact us directly for the latest details.",
        },
        {
          q: "Are consultations available online or in person?",
          a: "Please contact us directly for the latest details.",
        },
        {
          q: "What information should I bring?",
          a: "Please contact us directly for the latest details.",
        },
        {
          q: "How long does a consultation take?",
          a: "Please contact us directly for the latest details.",
        },
      ],
    },
    contact: {
      eyebrow: "Direct Enquiry",
      heading: "Contact & Visit",
      subtitle:
        "Reach out directly by phone or WhatsApp, or use the quick enquiry form to start a WhatsApp message.",
      practitionerLabel: "Practitioner",
      locationLabel: "Location",
      phoneLabel: "Phone & WhatsApp",
      callBtn: "Call Now",
      whatsappBtn: "WhatsApp",
      formTitle: "Quick WhatsApp Enquiry",
      formSubtitle:
        "Fill in the details below to open a pre-filled message in WhatsApp.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      serviceLabel: "Service of Interest",
      messageLabel: "Message (optional)",
      messagePlaceholder: "Share a brief note about your enquiry...",
      submitBtn: "Open in WhatsApp",
      formNote:
        "This form opens WhatsApp with your details. No information is stored on this website. Please do not enter birth details here — the practitioner can request anything needed directly on WhatsApp.",
      nameRequired: "Please enter your name.",
    },
    footer: {
      description:
        "Guidance in Vastu, astrology, numerology, and palmistry by Chittoory Shanmukyeshu.",
      navHeading: "Navigation",
      servicesHeading: "Services",
      contactHeading: "Contact",
      disclaimer: "Consultations are offered for personal guidance.",
      rights: "All rights reserved.",
    },
    welcomePopup: {
      badge: "Since 2019",
      title: "Quick Enquiry",
      subtitle:
        "Have a question about Vastu, astrology, numerology, or palmistry? Message us directly on WhatsApp.",
      namePlaceholder: "Your name (optional)",
      serviceLabel: "Select a service",
      whatsappBtn: "Chat on WhatsApp",
      callBtn: "Call Now",
      closeLabel: "Close enquiry box",
    },
    floating: {
      whatsapp: "WhatsApp",
      call: "Call",
      regionLabel: "Quick contact actions",
    },
  },
  te: {
    nav: {
      home: "హోమ్",
      about: "మా గురించి",
      certificates: "సర్టిఫికెట్లు",
      services: "సేవలు",
      gallery: "గ్యాలరీ",
      faq: "ప్రశ్నలు",
      contact: "సంప్రదించండి",
      bookCta: "సంప్రదింపు బుక్ చేయండి",
      skipToContent: "ప్రధాన విషయానికి వెళ్లండి",
    },
    hero: {
      sinceBadge: "2019 నుండి",
      headingLine1: "సమతుల్యత మరియు స్పష్టత కోసం",
      headingHighlight: "వాస్తు & జ్యోతిష్యం",
      subtitle:
        "Surya Astro Vastu తో వాస్తు, జ్యోతిష్యం, సంఖ్యాశాస్త్రం మరియు హస్తసాముద్రికం లో వ్యక్తిగత మార్గదర్శకత్వాన్ని తెలుసుకోండి.",
      primaryCta: "సంప్రదింపు బుక్ చేయండి",
      secondaryCta: "సేవలను చూడండి",
      emblemCaption: "సాంప్రదాయ మార్గదర్శకత్వం · యానాం – 533464",
    },
    marquee: [
      "ఎనర్జీ వాస్తు",
      "వేదిక వాస్తు",
      "16 జోన్ల వాస్తు",
      "సంఖ్యాశాస్త్రం",
      "KP జ్యోతిష్యం",
      "హస్తసాముద్రికం",
    ],
    about: {
      eyebrow: "మా సంస్థ గురించి",
      heading: "Chittoory Shanmukyeshu గారిని కలవండి",
      body: "Surya Astro Vastu వాస్తు, జ్యోతిష్యం, సంఖ్యాశాస్త్రం మరియు హస్తసాముద్రికం లో మార్గదర్శకత్వం అందిస్తుంది. వాస్తు మరియు జ్యోతిష్యంలో ఏడు సంవత్సరాల అనుభవంతో, Chittoory Shanmukyeshu గారు మీ స్థలాలకు మరియు వ్యక్తిగత ప్రశ్నలకు సాంప్రదాయ పద్ధతులను అర్థం చేసుకోవడంలో సహాయపడతారు.",
      establishedLabel: "స్థాపన",
      sinceValue: "2019 నుండి",
      experienceValue: "7 సంవత్సరాలు",
      experienceLabel: "వాస్తు & జ్యోతిష్య అనుభవం",
      locationPrefix: "ప్రాంతం:",
      cta: "వాట్సాప్‌లో సంప్రదించండి",
      photoCaptionRole: "కన్సల్టేషన్ కార్యాలయం · స్థాపన 2019",
    },
    services: {
      eyebrow: "సాంప్రదాయ మార్గదర్శకత్వం",
      heading: "మా సేవలు",
      subtitle:
        "వ్యక్తిగత మార్గదర్శకత్వం కోసం అందించే ఆరు సాంప్రదాయ వాస్తు మరియు జ్యోతిష్య సేవలు.",
      enquireBtn: "విచారించండి",
      items: {
        "energy-vastu": {
          name: "ఎనర్జీ వాస్తు",
          tag: "శక్తి సమతుల్యత",
          description:
            "నివాస లేదా కార్యాలయ స్థలంలోని వాతావరణం మరియు దిశల ప్రవాహాన్ని గమనిస్తూ, ప్రశాంతమైన మరియు సమతుల్యమైన పరిసరాల కోసం అందించే మార్గదర్శకత్వం.",
          highlights: ["ఇల్లు & కార్యాలయ పరిశీలన", "శక్తి ప్రవాహ మార్గదర్శకత్వం"],
        },
        "vedic-vastu": {
          name: "వేదిక వాస్తు",
          tag: "సాంప్రదాయ సూత్రాలు",
          description:
            "దిశలు, గదుల అమరిక మరియు పంచభూతాలను పరిగణలోకి తీసుకునే భారతీయ సాంప్రదాయ వాస్తు సూత్రాల ఆధారిత మార్గదర్శకత్వం.",
          highlights: ["దిశల సమన్వయం", "సాంప్రదాయ అమరిక అవగాహన"],
        },
        "16-zones-vastu": {
          name: "16 జోన్ల వాస్తు",
          tag: "దిశా జోన్లు",
          description:
            "ప్రాంగణాన్ని 16 దిశా జోన్లుగా విభజించి, ప్రతి భాగం రోజువారీ అవసరాలతో ఎలా అనుసంధానమై ఉందో అర్థం చేసుకోవడానికి అందించే పరిశీలన.",
          highlights: ["16-దిశల జోన్ల సమీక్ష", "స్థల వినియోగ పరిశీలన"],
        },
        numerology: {
          name: "సంఖ్యాశాస్త్రం",
          tag: "సంఖ్యల అధ్యయనం",
          description:
            "తేదీలు మరియు పేర్లతో అనుసంధానమైన సంఖ్యల సాంప్రదాయ అధ్యయనం ద్వారా వ్యక్తిగత ఆలోచనలకు మార్గదర్శకత్వం.",
          highlights: ["తేదీ & పేరు సంఖ్యల పరిశీలన", "వ్యక్తిగత అవగాహన"],
        },
        "kp-astrology": {
          name: "KP జ్యోతిష్యం",
          tag: "నక్షత్ర జ్యోతిష్యం",
          description:
            "గ్రహ స్థితులు మరియు సబ్-లార్డ్స్ ఆధారంగా కృష్ణమూర్తి పద్ధతి ద్వారా జాతక పరిశీలన మరియు మార్గదర్శకత్వం.",
          highlights: ["జాతక పరిశీలన", "సాంప్రదాయ KP పద్ధతి"],
        },
        palmistry: {
          name: "హస్తసాముద్రికం",
          tag: "హస్తరేఖలు",
          description:
            "వ్యక్తిగత మార్గదర్శకత్వంలో భాగంగా అరచేతిలోని రేఖలు మరియు ఆకారాలను గమనించే సాంప్రదాయ పద్ధతి.",
          highlights: ["అరచేతి రేఖల పరిశీలన", "సాంప్రదాయ అవగాహన"],
        },
      },
    },
    products: {
      eyebrow: "సాంప్రదాయ సేకరణ",
      heading: "వాస్తు వస్తువులు, రత్నాలు & బ్రాస్‌లెట్లు",
      subtitle:
        "వర్గం వారీగా చూడండి. లభ్యత మరియు మార్గదర్శకత్వం కోసం వాట్సాప్‌లో నేరుగా విచారించండి.",
      enquireBtn: "వాట్సాప్‌లో విచారించండి",
      note: "వ్యక్తిగత ఫోటోలు జోడించే వరకు రత్నాలు మరియు బ్రాస్‌లెట్లకు రంగు సూచికలు చూపబడ్డాయి. వివరాల కోసం నేరుగా సంప్రదించండి.",
      tabs: {
        all: "అన్ని వర్గాలు",
        vastuItems: "వాస్తు వస్తువులు",
        gemstones: "రత్నాలు",
        bracelets: "క్రిస్టల్ బ్రాస్‌లెట్లు",
      },
      subheadings: {
        vastuItems: {
          title: "వాస్తు వస్తువులు",
          subtitle: "బ్రహ్మస్థాన యంత్రం, శంకువు మరియు రత్నాల సేకరణ.",
        },
        gemstones: {
          title: "రత్నాలు (నవరత్నాలు & ఉపరత్నాలు)",
          subtitle: "వ్యక్తిగత జ్యోతిష్య సంప్రదింపులలో చర్చించే తొమ్మిది సాంప్రదాయ రత్నాలు.",
        },
        bracelets: {
          title: "క్రిస్టల్ బ్రాస్‌లెట్లు",
          subtitle: "విచారణ ఆధారంగా అందుబాటులో ఉండే క్రిస్టల్ బ్రాస్‌లెట్ రకాలు.",
        },
      },
      representativeLabel: "రంగు సూచన",
      items: {
        "brahmasthana-yantra": {
          name: "బ్రహ్మస్థాన యంత్రం",
          tag: "వాస్తు యంత్రం",
          description:
            "ఇల్లు, కార్యాలయం లేదా పూజా మందిరంలో సంప్రదాయబద్ధంగా పరిశీలించే బంగారు రంగు వాస్తు పురుష మండల పిరమిడ్ యంత్రం.",
        },
        shankuvu: {
          name: "శంకువు",
          tag: "చెక్క వాస్తు వస్తువు",
          description:
            "సాంప్రదాయ స్థల మరియు భూమిపూజ పద్ధతులలో ఉపయోగించే చెక్క వాస్తు శంకువు. పరిమాణం మరియు వివరాల కోసం సంప్రదించండి.",
        },
        gemstones: {
          name: "రత్నాలు",
          tag: "జ్యోతిష్యం",
          description:
            "వ్యక్తిగత జ్యోతిష్య సంప్రదింపులలో భాగంగా చర్చించే వివిధ సాంప్రదాయ రత్నాలు. వివరాల కోసం మమ్మల్ని సంప్రదించండి.",
        },
      },
    },
    whyChoose: {
      eyebrow: "మా పునాది",
      heading: "Surya Astro Vastu ని ఎందుకు ఎంచుకోవాలి",
      yearsSuffix: " సంవత్సరాలు",
      servicesSuffix: " సేవలు",
      points: [
        {
          badge: "2019",
          title: "2019 నుండి స్థాపించబడింది",
          description:
            "2019 నుండి Surya Astro Vastu పేరుతో సాంప్రదాయ మార్గదర్శకత్వాన్ని అందిస్తోంది.",
        },
        {
          badge: "7",
          title: "7 సంవత్సరాల అనుభవం",
          description:
            "వాస్తు మరియు జ్యోతిష్యంలో ఏడు సంవత్సరాల అనుభవంతో మీ ప్రశ్నలకు శ్రద్ధగా మార్గదర్శకత్వం.",
          countTo: 7,
          suffix: " సం.",
        },
        {
          badge: "6",
          title: "ఆరు సేవలు అందుబాటులో",
          description:
            "ఎనర్జీ వాస్తు, వేదిక వాస్తు, 16 జోన్ల వాస్తు, సంఖ్యాశాస్త్రం, KP జ్యోతిష్యం మరియు హస్తసాముద్రికం ఒకే చోట.",
          countTo: 6,
          suffix: " సేవలు",
        },
        {
          badge: "కాల్",
          title: "ఫోన్ & వాట్సాప్ సంప్రదింపు",
          description:
            "సంప్రదింపుల గురించి విచారించడానికి ఫోన్ లేదా వాట్సాప్ ద్వారా సులభంగా చేరుకోండి.",
        },
      ],
    },
    steps: {
      eyebrow: "సులభమైన విధానం",
      heading: "సంప్రదింపు దశలు",
      subtitle: "మీ విచారణను ప్రారంభించడానికి మూడు సులభమైన దశలు.",
      items: [
        {
          number: "1",
          title: "మమ్మల్ని సంప్రదించండి",
          description:
            "మీ విచారణ కోసం ఫోన్ చేయండి లేదా వాట్సాప్‌లో సందేశం పంపండి.",
        },
        {
          number: "2",
          title: "ఆసక్తి ఉన్న సేవను తెలియజేయండి",
          description:
            "వాస్తు, సంఖ్యాశాస్త్రం, KP జ్యోతిష్యం లేదా హస్తసాముద్రికంలో ఏ సేవ కావాలనో తెలపండి.",
        },
        {
          number: "3",
          title: "వివరాలను నేరుగా చర్చించండి",
          description:
            "మీ ప్రశ్నలు మరియు తదుపరి దశల గురించి Chittoory Shanmukyeshu గారితో నేరుగా మాట్లాడండి.",
        },
      ],
    },
    picker: {
      eyebrow: "సేవల ఎంపిక",
      heading: "మీకు ఏ సేవ అవసరం?",
      subtitle:
        "సాధారణ ప్రారంభ సూచన కోసం క్రింది అంశాన్ని ఎంచుకోండి లేదా మీకు కావలసిన సేవను మార్చండి.",
      topicPrompt: "అంశాన్ని ఎంచుకోండి",
      suggestedLabel: "సూచించిన ప్రారంభ సేవ",
      changeServiceLabel: "సేవను మార్చండి",
      disclaimer:
        "ఈ సూచనలు కేవలం ప్రారంభ మార్గదర్శకం మాత్రమే. వివరాలను నేరుగా చర్చించవచ్చు.",
      cta: "వాట్సాప్‌లో చర్చించండి",
      topics: [
        {
          id: "home",
          label: "ఇల్లు",
          suggestedServiceId: "vedic-vastu",
          note: "నివాస స్థలాల కోసం చాలా మంది వేదిక వాస్తు, ఎనర్జీ వాస్తు లేదా 16 జోన్ల వాస్తుతో ప్రారంభిస్తారు.",
        },
        {
          id: "business",
          label: "వ్యాపారం",
          suggestedServiceId: "16-zones-vastu",
          note: "కార్యాలయ మరియు వ్యాపార విచారణలు సాధారణంగా 16 జోన్ల వాస్తు లేదా ఎనర్జీ వాస్తుతో మొదలవుతాయి.",
        },
        {
          id: "marriage",
          label: "వివాహం",
          suggestedServiceId: "kp-astrology",
          note: "వ్యక్తిగత మరియు కుటుంబ సంబంధ ప్రశ్నలకు సాధారణంగా KP జ్యోతిష్యం పరిశీలించబడుతుంది.",
        },
        {
          id: "career",
          label: "కెరీర్",
          suggestedServiceId: "numerology",
          note: "కెరీర్ సంబంధిత ఆలోచనలు సంఖ్యాశాస్త్రం, KP జ్యోతిష్యం లేదా హస్తసాముద్రికంతో ప్రారంభించవచ్చు.",
        },
      ],
    },
    gallery: {
      eyebrow: "జ్ఞాపకాలు & దృశ్యాలు",
      heading: "ఫోటో గ్యాలరీ",
      subtitle:
        "కన్సల్టేషన్ కార్యాలయం, అవార్డు వేడుకలు మరియు వాస్తు & జ్యోతిష్య సెమినార్ల నుండి చిత్రాలు.",
      allPhotos: "అన్ని ఫోటోలు",
      photoSingular: "ఫోటో",
      photoPlural: "ఫోటోలు",
      sections: {
        consultations: {
          title: "కార్యాలయం & క్లయింట్ సంప్రదింపులు",
          subtitle:
            "వాస్తు చార్టులు, సందర్శకులు మరియు బృంద సెషన్లతో కన్సల్టేషన్ కార్యాలయం.",
        },
        awards: {
          title: "అవార్డులు & గుర్తింపులు",
          subtitle:
            "వేదిక ప్రదానోత్సవాలు, సర్టిఫికెట్ కార్యక్రమాలు మరియు జ్యోతిష్య సదస్సులు.",
        },
        seminars: {
          title: "సెమినార్లు & వర్క్‌షాప్‌లు",
          subtitle:
            "వాస్తు మరియు జ్యోతిష్య సెమినార్లలో పాల్గొన్న బృంద చిత్రాలు.",
        },
      },
      items: {
        "astrology-classroom-group-session": {
          title: "జ్యోతిష్య తరగతి & బృంద సెషన్",
          caption:
            "సందర్శకులు మరియు వాస్తు దిశా చార్టుతో కన్సల్టేషన్ డెస్క్ వద్ద చిత్రం.",
        },
        "client-group-with-consultant": {
          title: "క్లయింట్ బృందం & సన్మానం",
          caption:
            "కన్సల్టేషన్ కార్యాలయంలో వాస్తు చార్టు పక్కన సందర్శకులతో చిరునవ్వుల క్షణం.",
        },
        "vastu-award-stage-presentation": {
          title: "వాస్తు అవార్డు వేదిక కార్యక్రమం",
          caption: "వాస్తు సమావేశంలో వేదికపై గుర్తింపు క్షణం.",
        },
        "certificate-award-presentation": {
          title: "సర్టిఫికెట్ ప్రదానం",
          caption: "సెమినార్ కార్యక్రమంలో సర్టిఫికెట్ స్వీకరణ.",
        },
        "pradhanotsava-astrology-award-ceremony": {
          title: "ప్రదానోత్సవ జ్యోతిష్య అవార్డు కార్యక్రమం",
          caption:
            "మహతి ఆడిటోరియం, తిరుమల తిరుపతి దేవస్థానాలు వద్ద అవార్డు ప్రదానోత్సవం & జ్యోతిష్య సెమినార్ (11 డిసెంబర్ 2024).",
        },
        "seminar-group-portrait-wide": {
          title: "సెమినార్ బృంద చిత్రం",
          caption: "వాస్తు మరియు జ్యోతిష్య సెమినార్‌లో పాల్గొన్న వారి బృంద చిత్రం.",
        },
        "seminar-group-portrait-01": {
          title: "వర్క్‌షాప్ & సెమినార్ సమావేశం",
          caption: "సెమినార్ సెషన్ సందర్భంగా పాల్గొన్న వారి చిత్రం.",
        },
      },
    },
    certificates: {
      eyebrow: "శిక్షణ రికార్డులు",
      heading: "సర్టిఫికెట్లు & శిక్షణ",
      subtitle:
        "అందించబడిన కోర్సు మరియు శిక్షణ సర్టిఫికెట్లు. క్రింది వివరాలు ప్రతి PDF లో ముద్రించిన ప్రకారం చూపబడ్డాయి.",
      issuerLabel: "జారీ చేసిన సంస్థ",
      recipientLabel: "సర్టిఫికెట్‌పై పేరు",
      dateLabel: "తేదీ",
      viewBtn: "సర్టిఫికెట్ చూడండి",
      pdfLabel: "PDF డాక్యుమెంట్",
    },
    faq: {
      eyebrow: "ఉపయోగకర సమాచారం",
      heading: "తరచుగా అడిగే ప్రశ్నలు",
      subtitle: "సంప్రదించే ముందు సాధారణ ప్రశ్నలకు సమాధానాలు.",
      items: [
        {
          q: "మీరు ఏ సేవలను అందిస్తారు?",
          a: "Surya Astro Vastu లో ఎనర్జీ వాస్తు, వేదిక వాస్తు, 16 జోన్ల వాస్తు, సంఖ్యాశాస్త్రం, KP జ్యోతిష్యం మరియు హస్తసాముద్రికం సేవలు అందుబాటులో ఉన్నాయి.",
        },
        {
          q: "సంప్రదింపును ఎలా బుక్ చేసుకోవాలి?",
          a: "+91 78310 39456 కు నేరుగా కాల్ చేయడం ద్వారా లేదా ఈ వెబ్‌సైట్‌లోని వాట్సాప్ బటన్‌ల ద్వారా సందేశం పంపి సంప్రదించవచ్చు.",
        },
        {
          q: "కన్సల్టేషన్ ఫీజు ఎంత?",
          a: "తాజా వివరాల కోసం దయచేసి మమ్మల్ని నేరుగా సంప్రదించండి.",
        },
        {
          q: "ఆన్‌లైన్ లేదా నేరుగా సంప్రదింపులు అందుబాటులో ఉన్నాయా?",
          a: "తాజా వివరాల కోసం దయచేసి మమ్మల్ని నేరుగా సంప్రదించండి.",
        },
        {
          q: "ఏ సమాచారం తీసుకురావాలి?",
          a: "తాజా వివరాల కోసం దయచేసి మమ్మల్ని నేరుగా సంప్రదించండి.",
        },
        {
          q: "సంప్రదింపుకు ఎంత సమయం పడుతుంది?",
          a: "తాజా వివరాల కోసం దయచేసి మమ్మల్ని నేరుగా సంప్రదించండి.",
        },
      ],
    },
    contact: {
      eyebrow: "నేరుగా సంప్రదించండి",
      heading: "సంప్రదింపు & సందర్శన",
      subtitle:
        "ఫోన్ లేదా వాట్సాప్ ద్వారా నేరుగా చేరుకోండి, లేదా క్రింది ఫారమ్ ద్వారా వాట్సాప్ సందేశాన్ని ప్రారంభించండి.",
      practitionerLabel: "నిపుణులు",
      locationLabel: "ప్రాంతం",
      phoneLabel: "ఫోన్ & వాట్సాప్",
      callBtn: "కాల్ చేయండి",
      whatsappBtn: "వాట్సాప్",
      formTitle: "త్వరిత వాట్సాప్ విచారణ",
      formSubtitle:
        "క్రింది వివరాలను పూరించి వాట్సాప్‌లో సందేశాన్ని ప్రారంభించండి.",
      nameLabel: "మీ పేరు",
      namePlaceholder: "మీ పేరును నమోదు చేయండి",
      serviceLabel: "ఆసక్తి ఉన్న సేవ",
      messageLabel: "సందేశం (ఐచ్ఛికం)",
      messagePlaceholder: "మీ విచారణ గురించి సంక్షిప్తంగా రాయండి...",
      submitBtn: "వాట్సాప్‌లో తెరవండి",
      formNote:
        "ఈ ఫారమ్ మీ వివరాలతో వాట్సాప్‌ను తెరుస్తుంది. ఈ వెబ్‌సైట్‌లో ఎలాంటి డేటా నిల్వ చేయబడదు. దయచేసి ఇక్కడ జన్మ వివరాలు నమోదు చేయకండి.",
      nameRequired: "దయచేసి మీ పేరును నమోదు చేయండి.",
    },
    footer: {
      description:
        "Chittoory Shanmukyeshu గారి ఆధ్వర్యంలో వాస్తు, జ్యోతిష్యం, సంఖ్యాశాస్త్రం మరియు హస్తసాముద్రిక మార్గదర్శకత్వం.",
      navHeading: "నావిగేషన్",
      servicesHeading: "సేవలు",
      contactHeading: "సంప్రదింపు",
      disclaimer: "సంప్రదింపులు వ్యక్తిగత మార్గదర్శకత్వం కోసం అందించబడతాయి.",
      rights: "అన్ని హక్కులు ప్రత్యేకించబడినవి.",
    },
    welcomePopup: {
      badge: "2019 నుండి",
      title: "త్వరిత విచారణ",
      subtitle:
        "వాస్తు, జ్యోతిష్యం, సంఖ్యాశాస్త్రం లేదా హస్తసాముద్రికం గురించి ప్రశ్న ఉందా? వాట్సాప్‌లో నేరుగా సందేశం పంపండి.",
      namePlaceholder: "మీ పేరు (ఐచ్ఛికం)",
      serviceLabel: "సేవను ఎంచుకోండి",
      whatsappBtn: "వాట్సాప్‌లో మాట్లాడండి",
      callBtn: "కాల్ చేయండి",
      closeLabel: "విచారణ బాక్స్ మూసివేయండి",
    },
    floating: {
      whatsapp: "వాట్సాప్",
      call: "కాల్",
      regionLabel: "త్వరిత సంప్రదింపు",
    },
  },
};
