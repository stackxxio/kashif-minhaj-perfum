export const MAIN_PRODUCT = {
  id: "kashif-minhaj-signature",
  name: "KASHIF MINHAJ",
  tagline: "The Sovereign Fragrance of Arabian Luxury",
  subtitle: "Extrait de Parfum • 100ml / 3.4 fl. oz.",
  price: 295,
  currency: "£", // UK Client default currency
  rating: 4.99,
  reviewsCount: 184,
  concentration: "Extrait de Parfum (32% Pure Fragrance Essence)",
  volume: "100ml / 3.4 fl. oz.",
  longevity: "18+ Hours",
  origin: "Taif, Dubai & Grasse",
  gender: "Unisex / Regal",
  bestFor: "Grand Occasions, VIP Gifting & Evening Sovereign Signature",
  description: "An extraordinary masterwork created for the discerning connoisseur. Blending rare wild agarwood, dawn-picked Taif rose, warm smoked amber, and velvet royal white musk. Housed in a custom deep burgundy glass bottle adorned with gold Arabic calligraphy logo, paired with a matching luxury cylindrical velvet gift box.",
  notes: {
    top: [
      { name: "Cambodian Wild Oud", detail: "Aged 25-year agarwood resin" },
      { name: "Persian Saffron", detail: "Hand-picked crimson threads" },
      { name: "Calabrian Bergamot", detail: "Sun-ripened citrus spark" }
    ],
    heart: [
      { name: "Royal Taif Rose", detail: "Dawn-harvested mountain petals" },
      { name: "Smoked Golden Amber", detail: "Fossilized warm resinous sap" },
      { name: "Night Jasmine", detail: "Sensual floral elegance" }
    ],
    base: [
      { name: "Velvet Royal White Musk", detail: "Magnetic long-lasting aura" },
      { name: "Mysore Sandalwood", detail: "Creamy sacred wood notes" },
      { name: "Madagascar Bourbon Vanilla", detail: "Balsamic warm finish" }
    ]
  },
  image: "/images/kashif_minhaj_main.webp",
  bottleDarkImage: "/images/kashif_minhaj_bottle_dark.webp",
  detailImage: "/images/kashif_minhaj_detail.webp",
  accentColor: "#5A1015",
  highlightColor: "#C5A059",
  isFeatured: true,
  isBestseller: true
};

const defaultNotes = {
  top: [
    { name: "Cambodian Wild Oud Wood", detail: "Aged 25-year wild agarwood resin" },
    { name: "Persian Saffron Threads", detail: "Hand-harvested crimson spice" },
    { name: "Calabrian Bergamot", detail: "Sun-ripened citrus radiance" }
  ],
  heart: [
    { name: "Royal Taif Rose", detail: "Dawn-picked Saudi mountain petals" },
    { name: "Smoked Amber Resins", detail: "Warm golden fossilized sap" },
    { name: "Night-Blooming Jasmine", detail: "Sensual floral richness" }
  ],
  base: [
    { name: "Royal White Musk", detail: "Velvety long-lasting foundation" },
    { name: "Mysore Sandalwood", detail: "Creamy sacred wood notes" },
    { name: "Madagascar Bourbon Vanilla", detail: "Subtle balsamic warmth" }
  ]
};

export const PERFUMES = [
  {
    id: "oud-al-layl",
    name: "OUD AL LAYL",
    subtitle: "Extrait de Parfum",
    tagline: "Mysterious Night Oud",
    price: 295,
    rating: 4.95,
    reviewsCount: 96,
    image: "/images/kashif_minhaj_bottle_dark.webp",
    accentColor: "#5A1015",
    isFeatured: false,
    isCenter: false,
    description: "Deep Cambodian agarwood resin steeped in night-blooming jasmine and smoked amber.",
    notes: {
      top: [
        { name: "Black Pepper", detail: "Spicy aromatic kick" },
        { name: "Wild Agarwood", detail: "Smoky Cambodian resin" },
        { name: "Bergamot", detail: "Crisp citrus top note" }
      ],
      heart: [
        { name: "Smoked Leather", detail: "Rich dark texture" },
        { name: "Midnight Oud", detail: "Deep wood essence" },
        { name: "Frankincense", detail: "Omani resinous incense" }
      ],
      base: [
        { name: "Black Musk", detail: "Intense lingering finish" },
        { name: "Dark Amber", detail: "Fossilized warm resin" },
        { name: "Cedarwood", detail: "Dry majestic wood" }
      ]
    }
  },
  {
    id: "royal-amber",
    name: "ROYAL AMBER",
    subtitle: "Extrait de Parfum",
    tagline: "Golden Imperial Resins",
    price: 295,
    rating: 4.97,
    reviewsCount: 112,
    image: "/images/kashif_minhaj_bottle_dark.webp",
    accentColor: "#C5A059",
    isFeatured: false,
    isCenter: false,
    description: "Luminous amber resins infused with sweet cinnamon bark and warm tonka bean.",
    notes: {
      top: [
        { name: "Cardamom Pods", detail: "Aromatic green spice" },
        { name: "Cinnamon Bark", detail: "Warm golden spice" },
        { name: "Nutmeg", detail: "Exotic rich opening" }
      ],
      heart: [
        { name: "Golden Amber", detail: "Molten warm resin" },
        { name: "Taif Rose", detail: "Subtle floral heart" },
        { name: "Honeyed Myrrh", detail: "Balsamic sweetness" }
      ],
      base: [
        { name: "Tonka Bean", detail: "Creamy vanilla sweetness" },
        { name: "Patchouli", detail: "Earthy woody foundation" },
        { name: "Ambergris", detail: "Magnetic royal trail" }
      ]
    }
  },
  {
    id: "kashif-minhaj",
    name: "KASHIF MINHAJ",
    subtitle: "Extrait de Parfum",
    tagline: "The Crown Signature Sovereign",
    price: 295,
    rating: 4.99,
    reviewsCount: 184,
    image: "/images/kashif_minhaj_bottle_dark.webp",
    accentColor: "#5A1015",
    isFeatured: true,
    isCenter: true, // Center Highlighted item in Signature Collection
    description: "The flagship masterwork blending wild Cambodian Oud, royal Taif rose, and golden amber.",
    notes: MAIN_PRODUCT.notes
  },
  {
    id: "arabian-rose",
    name: "ARABIAN ROSE",
    subtitle: "Extrait de Parfum",
    tagline: "Velvet Midnight Taif Blossom",
    price: 295,
    rating: 4.96,
    reviewsCount: 128,
    image: "/images/kashif_minhaj_bottle_dark.webp",
    accentColor: "#5A1015",
    isFeatured: false,
    isCenter: false,
    description: "Velvety crimson Taif rose petals shrouded in smoky Omani frankincense.",
    notes: {
      top: [
        { name: "Damask Rosebud", detail: "Fresh misty blossom" },
        { name: "Pink Pepper", detail: "Sparkling spicy radiance" },
        { name: "Mandarin", detail: "Juicy citrus accent" }
      ],
      heart: [
        { name: "Royal Taif Rose", detail: "Deep crimson mountain rose" },
        { name: "White Jasmine", detail: "Intimate floral elegance" },
        { name: "Geranium", detail: "Green herbal rose" }
      ],
      base: [
        { name: "White Musk", detail: "Clean soft aura" },
        { name: "Sandalwood", detail: "Creamy smooth wood" },
        { name: "Amber Wood", detail: "Warm lingering finish" }
      ]
    }
  },
  {
    id: "sandal-elixir",
    name: "SANDAL ELIXIR",
    subtitle: "Extrait de Parfum",
    tagline: "Sacred Creamy Mysore Sandal",
    price: 295,
    rating: 4.94,
    reviewsCount: 88,
    image: "/images/kashif_minhaj_bottle_dark.webp",
    accentColor: "#C5A059",
    isFeatured: false,
    isCenter: false,
    description: "Creamy Mysore sandalwood layered with powdery Florentine iris and Tuscan leather.",
    notes: {
      top: [
        { name: "Violet Leaf", detail: "Fresh botanical greenness" },
        { name: "Green Cardamom", detail: "Crisp aromatic spice" },
        { name: "Papyrus", detail: "Dry woody whisper" }
      ],
      heart: [
        { name: "Florentine Iris", detail: "Powdery aristocratic heart" },
        { name: "Soft Leather", detail: "Luxury smooth texture" },
        { name: "Cedar", detail: "Structured dry bark" }
      ],
      base: [
        { name: "Mysore Sandalwood", detail: "Pure sacred creamy wood" },
        { name: "Cashmere Wood", detail: "Velvet soft trail" },
        { name: "Golden Amber", detail: "Warm soothing finish" }
      ]
    }
  }
];

export const BRAND_FEATURES = [
  {
    id: 1,
    title: "Extrait de Parfum",
    subtitle: "32% Pure Fragrance Oils",
    desc: "Highest oil concentration for unmatched scent longevity lasting up to 18 hours.",
    icon: "Sparkles"
  },
  {
    id: 2,
    title: "Sovereign Packaging",
    subtitle: "Bespoke Cylinder Gift Box",
    desc: "Signature burgundy glass bottle paired with a gold-embossed cylindrical luxury box.",
    icon: "Box"
  },
  {
    id: 3,
    title: "Complimentary Express UK Shipping",
    subtitle: "Next-Day Royal Mail Tracked",
    desc: "Includes complimentary 2ml luxury discovery samples with every order.",
    icon: "Truck"
  },
  {
    id: 4,
    title: "100% Authentic Guarantee",
    subtitle: "Direct From London & Dubai",
    desc: "Handcrafted in limited batches using 100% pure organic wild agarwood.",
    icon: "ShieldCheck"
  }
];

export const BRAND_EXPERIENCES = [
  {
    id: 1,
    title: "Wild Cambodian Agarwood",
    subtitle: "Aged 25 Years",
    desc: "Harvested from wild natural resin trees and aged for over two decades to develop unrepeatable aromatic complexity.",
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Dawn-Picked Taif Roses",
    subtitle: "Saudi Arabian Mountains",
    desc: "Hand-picked at dawn before the sun evaporates the delicate natural essential oils of mountain rosebuds.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Bespoke Packaging Craft",
    subtitle: "Gold Foil Calligraphy",
    desc: "Encased in rich burgundy lacquer cylinder boxes adorned with custom gold Arabic calligraphy.",
    image: "/images/kashif_minhaj_main.webp"
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Complimentary UK Next-Day Shipping",
    desc: "Every order is dispatched via Royal Mail Special Delivery with signature tracking.",
    icon: "Truck"
  },
  {
    id: 2,
    title: "2ml Discovery Sample Included",
    desc: "Test the sample first. If you decide not to keep it, return the unopened 100ml bottle for a full refund.",
    icon: "Gift"
  },
  {
    id: 3,
    title: "Artisanal Limited Batches",
    desc: "Distilled in limited quarterly micro-batches of only 500 bottles globally.",
    icon: "Crown"
  },
  {
    id: 4,
    title: "Sovereign Customer Care",
    desc: "Dedicated VIP concierge based in London to assist with gifting and bespoke delivery.",
    icon: "Headphones"
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Lord Edward Harrington",
    location: "Mayfair, London",
    role: "Fragrance Collector",
    quote: "Kashif Minhaj is without question the most magnificent Oud scent in my collection. The Cambodian agarwood note is rich, authentic, and lasts well beyond 18 hours.",
    rating: 5
  },
  {
    id: 2,
    name: "Sophia Al-Mansoor",
    location: "Knightsbridge, London",
    role: "Luxury Lifestyle Editor",
    quote: "The cylindrical burgundy velvet box makes unboxing an absolute event. The scent trail of Taif rose and smoked amber turns heads everywhere I go.",
    rating: 5
  },
  {
    id: 3,
    name: "Marcus Vance",
    location: "Edinburgh, Scotland",
    role: "Verified Purchaser",
    quote: "Exceptional speed of delivery in the UK. The 32% oil concentration is real—a single spray lasts from morning until night.",
    rating: 5
  }
];

export const INSTAGRAM_IMAGES = [
  {
    id: 1,
    url: "/images/kashif_minhaj_main.webp",
    likes: "2.4k",
    comments: "148"
  },
  {
    id: 2,
    url: "/images/kashif_minhaj_bottle_dark.webp",
    likes: "3.1k",
    comments: "210"
  },
  {
    id: 3,
    url: "/images/kashif_minhaj_detail.webp",
    likes: "1.9k",
    comments: "95"
  },
  {
    id: 4,
    url: "/images/signature_bg.webp",
    likes: "4.2k",
    comments: "312"
  }
];

export const FAQS = [
  {
    category: "Composition & Performance",
    question: "What is the oil concentration & longevity of Kashif Minhaj?",
    answer: "Kashif Minhaj is formulated at an extraordinary 32% pure oil concentration (Extrait de Parfum). Blending 25-year aged wild Cambodian agarwood, dawn-picked Taif rose, and dark smoked amber, a single application lingers effortlessly for 18+ hours with a majestic projection scent trail."
  },
  {
    category: "Sourcing & Craftsmanship",
    question: "How is the rare Wild Oud & Taif Rose harvested?",
    answer: "Our wild agarwood is ethically extracted from 25-year-old wild Aquilaria trees in Cambodia, while our Taif rose petals are harvested by hand at dawn in Saudi Arabia's high mountains to capture peak aromatic concentration."
  },
  {
    category: "Presentation & Gifting",
    question: "What is included with the signature presentation packaging?",
    answer: "Each 100ml glass bottle arrives housed in a bespoke deep burgundy cylindrical velvet presentation box featuring gold foil Arabic calligraphy, a magnetic closure, and a protective satin velvet cradle."
  },
  {
    category: "Sampling & Returns",
    question: "Can I test a sample spray before unsealing the full bottle?",
    answer: "Yes. Every order includes a complimentary 2ml luxury sample spray of Kashif Minhaj. We encourage you to experience the sample first. If you choose not to keep the 100ml bottle, return it unopened within 30 days for a full refund."
  },
  {
    category: "Bespoke Customization",
    question: "Is custom bottle engraving available?",
    answer: "We offer complimentary precision laser engraving on the glass shoulder of the bottle in metallic gold. You may add custom initials, a family crest, or memorable dates (up to 15 characters) at checkout."
  },
  {
    category: "Shipping & Delivery",
    question: "What are the delivery timeframes for UK & Global orders?",
    answer: "All orders within the United Kingdom enjoy complimentary Next-Day Express Delivery via Royal Mail Special Delivery. International orders are dispatched via DHL Express (2-4 business days worldwide) with duties pre-paid."
  }
];
