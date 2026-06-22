// ─────────────────────────────────────────────────────────────
// Thee Grace Garden — Single Source of Truth (Part 1)
// Every fact displayed on the site comes from this file.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: "Thee Grace Garden",
  nameShort: "Grace Garden",
  tagline: "We Fulfill Your Dreams.",
  taglineAlt: "Where dreams come true · Your perfect destination.",
  positioning:
    "An established, grand, one-stop wedding & banquet destination in Kanpur — three lawns, two banquet halls, comfortable rooms and ample parking, for celebrations from intimate to monumental.",
} as const;

export const CONTACT = {
  phonePrimary: "+919389020601",
  phonePrimaryDisplay: "093890 20601",
  phoneSecondary: "+917678882888",
  phoneSecondaryDisplay: "076788 82888",
  whatsappUrl: "https://wa.me/919389020601",
  whatsappNumber: "919389020601",
  email: "theegracegroup@gmail.com",
  instagram: "https://www.instagram.com/theegracegarden/",
  instagramHandle: "@theegracegarden",
  youtube: "https://www.youtube.com/channel/UC5XuFLXHIQvYX-hrxs9iuIw",
  youtubeLabel: "Thee Grace Garden on YouTube",
} as const;

export const LOCATION = {
  address: "143/13A, Koyla Nagar, Daheli Sujanpur, Kanpur, Uttar Pradesh 208021",
  landmark: "Opp. Indian Bank, near Koyla Nagar Police Chowki",
  city: "Kanpur",
  state: "Uttar Pradesh",
  pincode: "208021",
  googleMapsUrl: "https://maps.app.goo.gl/EhhsSScxJJqDDbu47",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.1!2d80.35!3d26.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI4JzEyLjAiTiA4MMKwMjEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1",
  lat: 26.47,
  lng: 80.35,
  distances: [
    { label: "Kanpur Central Railway Station", distance: "[X] km" },
    { label: "Kanpur Airport (Chakeri)", distance: "[Y] km" },
  ],
} as const;

export const HOURS = {
  office: "10:00 AM – 8:00 PM",
  officeNote: "Open daily",
  events: "Events hosted late into the night",
} as const;

export const TRUST = {
  rating: 4.4,
  ratingSource: "Google",
  reviewCount: "1,300+",
  reviewCountNum: 1300,
  lawns: 3,
  halls: 2,
  parkingCapacity: "150+",
  parallelWeddings: 2,
} as const;

export interface Space {
  id: string;
  name: string;
  evocativeName: string;
  type: "lawn" | "hall";
  capacity: string;
  capacityRange: string;
  vibe: string;
  description: string;
  placeholder: string;
  imageSrc?: string;
  features: string[];
}

export const SPACES: Space[] = [
  {
    id: "wedding-lawn",
    name: "Wedding Lawn",
    evocativeName: "Wedding Lawn",
    type: "lawn",
    capacity: "500+",
    capacityRange: "Many hundreds",
    vibe: "Monumental celebrations under the open sky",
    description:
      "An expansive canvas for monumental weddings where hundreds gather under the stars. Impeccable landscaping meets grand-scale infrastructure.",
    placeholder: "Wedding Lawn Image",
    imageSrc: "/photos/2.png",
    features: ["Open-air", "Grand scale", "Landscaped", "Versatile"],
  },
  {
    id: "banquet-hall",
    name: "Banquet Hall",
    evocativeName: "Banquet Hall",
    type: "hall",
    capacity: "200–300",
    capacityRange: "200–300 guests",
    vibe: "Air-conditioned regal grandeur",
    description:
      "A fully air-conditioned banquet hall that seats 200 to 300 guests in climate-controlled comfort. Elegant interiors, professional lighting, and impeccable service — every season, every occasion.",
    placeholder: "Banquet Hall Image",
    imageSrc: "/photos/7.png",
    features: ["Air-conditioned", "200–300 capacity", "Year-round", "Indoor"],
  },
];

export const OCCASIONS = [
  "Weddings",
  "Receptions",
  "Engagement",
  "Sangeet",
  "Mehndi",
  "Haldi",
  "Birthday Parties",
  "Anniversaries",
  "Corporate Events",
  "Get-togethers",
  "Farewells",
] as const;

export const AMENITIES = [
  { icon: "lawn", label: "Grand Lawn" },
  { icon: "hall", label: "AC Banquet Hall" },
  { icon: "room", label: "AC Guest Rooms" },
  { icon: "catering", label: "In-house Catering & Custom Menus" },
  { icon: "decor", label: "Elegant Décor & Stage" },
  { icon: "dj", label: "DJ / Sound System [confirm]" },
  { icon: "parking", label: "Parking for 150+ Cars + Valet" },
  { icon: "power", label: "Power Backup" },
  { icon: "indoor-outdoor", label: "Indoor + Outdoor Settings" },
  { icon: "location", label: "Central In-city Location" },
  { icon: "payment", label: "Digital Payments Accepted" },
] as const;

export const WEDDING_TABS = [
  {
    id: "hindu",
    label: "Hindu",
    title: "Hindu Wedding Celebrations",
    description:
      "From the sacred pheras to the grand vidaai — every ritual honoured in a setting that matches the magnitude of the moment. Multiple lawns and halls let you host the complete multi-day celebration under one roof.",
    placeholder: "Wedding Décor Image",
    imageSrc: "/photos/10.png",
  },
  {
    id: "muslim",
    label: "Muslim",
    title: "Nikah & Walima Celebrations",
    description:
      "Elegant, spacious, and thoughtfully arranged — our halls and lawns provide the perfect canvas for nikah ceremonies and walima receptions that honour tradition while embracing grandeur.",
    placeholder: "Mandap / Stage Image",
    imageSrc: "/photos/1.png",
  },
  {
    id: "sikh",
    label: "Sikh / Punjabi",
    title: "Anand Karaj & Punjabi Weddings",
    description:
      "The vibrant energy of a Punjabi celebration deserves a venue that can match its spirit — from the solemnity of the Anand Karaj to the joyous revelry of the sangeet and reception.",
    placeholder: "Sangeet Setup Image",
    imageSrc: "/photos/8.png",
  },
  {
    id: "pre-wedding",
    label: "Sangeet · Mehndi · Haldi",
    title: "Pre-Wedding Celebrations",
    description:
      "The celebrations before the wedding are memories in their own right. Our intimate court and garden lawn are designed for the colour, music, and warmth of sangeet, mehndi, and haldi.",
    placeholder: "Sangeet Setup Image",
    imageSrc: "/photos/5.png",
  },
  {
    id: "corporate",
    label: "Corporate & Social",
    title: "Corporate Events & Social Gatherings",
    description:
      "From milestone birthdays and anniversaries to corporate conferences and farewells — our air-conditioned halls offer a professional yet elegant setting for every occasion.",
    placeholder: "Reception Stage Image",
    imageSrc: "/photos/7.png",
  },
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Spaces", href: "#spaces" },
  { label: "Weddings", href: "#weddings" },
  { label: "Amenities", href: "#amenities" },
  { label: "Contact", href: "#contact" },
] as const;

export const FAQ_TABS = [
  {
    id: "spaces",
    label: "Spaces & Capacity",
    questions: [
      {
        q: "How many spaces does Thee Grace Garden have?",
        a: "We have five distinct spaces — three outdoor lawns (The Grand Lawn, The Garden Lawn, and The Intimate Court) and two fully air-conditioned banquet halls (The Crown Hall and The Regal Hall). Each can be booked independently or together for multi-function celebrations.",
      },
      {
        q: "What is the capacity of the largest lawn?",
        a: "The Grand Lawn can accommodate many hundreds of guests and is ideal for large-scale weddings and receptions. For exact current capacity configurations, please reach out to our events team.",
      },
      {
        q: "Can two weddings happen at the same time?",
        a: "Yes — this is one of our unique strengths. With two independent banquet halls (The Crown Hall and The Regal Hall), each with its own entrance and service infrastructure, we can host two celebrations simultaneously without any overlap.",
      },
      {
        q: "Do you host small, intimate gatherings?",
        a: "Absolutely. The Intimate Court is designed specifically for close gatherings of 50 to 60 guests — engagements, roka ceremonies, milestone birthdays, or any celebration where warmth and personal attention matter most.",
      },
    ],
  },
  {
    id: "catering",
    label: "Catering",
    questions: [
      {
        q: "Do you provide in-house catering?",
        a: "Yes, we offer in-house catering with fully customizable menus. Whether you prefer pure vegetarian, Jain, non-vegetarian, or mixed menus — our team works with you to craft a dining experience that delights every guest. [confirm in-house vs outside caterers allowed]",
      },
      {
        q: "Can we see the menu options before booking?",
        a: "Of course. Once you enquire, our events team will share detailed menu options and can arrange a tasting session. We'll work with you to build a custom menu that fits your celebration and budget.",
      },
      {
        q: "Are prices available on the website?",
        a: "Pricing is customized for each celebration based on guest count, menu selections, décor, and space requirements. Please reach out via WhatsApp or our enquiry form for a personalized quote.",
      },
    ],
  },
  {
    id: "booking",
    label: "Dates & Booking",
    questions: [
      {
        q: "How far in advance should I book?",
        a: "For wedding season dates (October–February), we recommend booking 3 to 6 months in advance. Off-season and weekday dates are often available on shorter notice. Use our availability checker or WhatsApp us to confirm your preferred date.",
      },
      {
        q: "What is the booking process?",
        a: "Start by submitting an enquiry with your preferred date, guest count, and event type. Our team will confirm availability and share a customized quotation. A booking advance secures your date. The entire process can be completed in person or remotely.",
      },
      {
        q: "Is there a cancellation policy?",
        a: "Yes, our cancellation and refund terms are shared at the time of booking confirmation. Please speak with our events team for the detailed policy applicable to your event.",
      },
    ],
  },
  {
    id: "rooms",
    label: "Rooms & Stay",
    questions: [
      {
        q: "Do you have guest rooms on-site?",
        a: "Yes — we offer comfortable air-conditioned rooms so your outstation guests can stay close to the celebration. This means less travel, more time together, and a seamless experience from ceremony to after-party.",
      },
      {
        q: "How many rooms are available?",
        a: "Room availability varies. Please enquire with your expected guest count and we'll arrange the best stay configuration for your party. [confirm exact room count]",
      },
    ],
  },
  {
    id: "parking",
    label: "Parking & Getting Here",
    questions: [
      {
        q: "How much parking is available?",
        a: "We have parking for 150+ cars, with valet assistance available for your guests' convenience. Even the largest celebrations have ample space for every vehicle.",
      },
      {
        q: "Where exactly is Thee Grace Garden?",
        a: "We're at 143/13A, Koyla Nagar, Daheli Sujanpur, Kanpur — opposite Indian Bank, near Koyla Nagar Police Chowki. Central and easy to reach from anywhere in the city. Look for the Google Maps link on our website for turn-by-turn directions.",
      },
      {
        q: "Is there easy access for elderly guests and those with mobility needs?",
        a: "Yes. Our venue is designed with accessible pathways and ground-level entry points. If you have specific accessibility requirements, please let us know in advance and we'll make arrangements.",
      },
    ],
  },
] as const;

export const GALLERY_FILTERS = [
  { id: "all", label: "All" },
  { id: "lawns", label: "Lawns" },
  { id: "halls", label: "Halls" },
  { id: "decor", label: "Décor" },
  { id: "weddings", label: "Weddings" },
  { id: "rooms", label: "Rooms" },
] as const;

export const GALLERY_ITEMS = [
  { label: "Gallery 1", category: "lawns", placeholder: "Gallery 1", imageSrc: "/photos/2.png" },
  { label: "Gallery 2", category: "lawns", placeholder: "Gallery 2", imageSrc: "/photos/5.png" },
  { label: "Gallery 3", category: "lawns", placeholder: "Gallery 3", imageSrc: "/photos/8.png" },
  { label: "Gallery 4", category: "halls", placeholder: "Gallery 4", imageSrc: "/photos/4.png" },
  { label: "Gallery 5", category: "halls", placeholder: "Gallery 5", imageSrc: "/photos/7.png" },
  { label: "Gallery 6", category: "decor", placeholder: "Gallery 6", imageSrc: "/photos/3.png" },
  { label: "Gallery 7", category: "decor", placeholder: "Gallery 7", imageSrc: "/photos/9.png" },
  { label: "Gallery 8", category: "weddings", placeholder: "Gallery 8", imageSrc: "/photos/1.png" },
  { label: "Gallery 9", category: "weddings", placeholder: "Gallery 9", imageSrc: "/photos/10.png" },
  { label: "Gallery 10", category: "weddings", placeholder: "Gallery 10", imageSrc: "/photos/8.png" },
  { label: "Gallery 11", category: "rooms", placeholder: "Gallery 11", imageSrc: "/photos/6.png" },
  { label: "Gallery 12", category: "rooms", placeholder: "Gallery 12", imageSrc: "/photos/9.png" },
] as const;

export const ENQUIRY_OPTIONS = {
  occasions: [
    "Wedding (multi-day)",
    "Wedding (single day)",
    "Reception",
    "Engagement / Roka",
    "Sangeet",
    "Birthday",
    "Corporate Event",
    "Other",
  ],
  guestRanges: [
    "Under 60",
    "60–200",
    "200–300",
    "300+",
    "Two simultaneous events",
  ],
  spaces: [
    "The Grand Lawn",
    "The Garden Lawn",
    "The Intimate Court",
    "The Crown Hall",
    "The Regal Hall",
    "Undecided — help me choose",
  ],
  foodPreferences: [
    "Pure Vegetarian",
    "Jain",
    "Veg + Egg",
    "Non-vegetarian",
    "Mixed",
    "Discuss with us",
  ],
  roomsNeeded: ["Yes", "No", "Discuss with us"],
  hearAboutUs: [
    "Referral",
    "Instagram",
    "YouTube",
    "Wedding Planner",
    "Google Search",
    "Other",
  ],
} as const;

export const SECURITY_LINE =
  "For genuine bookings, confirm only via +91 93890 20601 / +91 76788 82888. Beware of fraudulent agents.";

export const SEO = {
  title: "Thee Grace Garden — Wedding Lawn & Banquet Hall in Kanpur (Koyla Nagar)",
  description:
    "Thee Grace Garden: Kanpur's premier wedding lawn & banquet hall in Koyla Nagar, Daheli Sujanpur. Three lawns, two AC banquet halls, 150+ car parking. 4.4★ rated, 1300+ celebrations. Book your dream wedding today.",
  keywords: [
    "wedding lawn in Kanpur",
    "banquet hall Koyla Nagar",
    "marriage garden Daheli Sujanpur",
    "AC banquet hall Kanpur",
    "wedding venue Kanpur",
    "Thee Grace Garden",
    "The Grace Garden Kanpur",
  ],
  ogImage: "[OG Image 1200x630]",
} as const;
