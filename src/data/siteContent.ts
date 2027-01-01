export interface LocalizedText {
  en: string;
  si: string;
  ta: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  category: string;
  status: "upcoming" | "ongoing" | "completed";
  image: string;
  published: boolean;
  location?: string;
  date?: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
}

export interface NewsItem {
  id: string;
  slug: string;
  category: "Announcement" | "Notice" | "Event" | "News";
  date: string;
  image: string;
  published: boolean;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
}

export interface DirectorItem {
  id: string;
  name: string;
  role: string;
  department: string;
  category: "board" | "governing";
  bio: string;
  qualifications: string;
  email: string;
  phone: string;
  term: string;
  image: string;
  order: number;
  active: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  caption?: string;
  date?: string;
  published: boolean;
}

export interface BankingProduct {
  id: string;
  category: "savings" | "loans" | "deposits" | "digital" | "funds";
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  eligibility: string;
  accent: "navy" | "green" | "orange" | "burgundy" | "gold";
  active: boolean;
}

export interface SiteSettings {
  heroHeadline: string;
  heroSubtitle: string;
  heroBadge: string;
  introTitle: string;
  introDescription: string;
  visionText: string;
  missionText: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  officeHours: string;
  registrationNo: string;
  establishedYear: string;
  governingAct: string;
  announcementBanner: string;
  announcementEnabled: boolean;
  facebookUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
}

export interface LocalApplicationRecord {
  id: string;
  reference_number: string;
  full_name: string;
  email: string;
  contact_number: string;
  nic_passport?: string;
  membership_category: string;
  province: string;
  district: string;
  ds_division: string;
  occupation: string;
  industry_field: string;
  reason_for_joining: string;
  status: "pending" | "under_review" | "approved" | "rejected";
  admin_notes?: string;
  created_at: string;
}

export interface LocalContactMessage {
  id: string;
  name: string;
  email: string;
  contact_number?: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  created_at: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroHeadline: "Building Stronger Communities Through Cooperation.",
  heroSubtitle:
    "Connecting people, industries, construction, and community enterprises through a shared vision of sustainable development and collective progress.",
  heroBadge: "Cooperative Development Network",
  introTitle: "A Cooperative Platform for Industrial & Community Progress",
  introDescription:
    "ICDCS (Industries and Construction Development Cooperative Society) is a cooperative organization dedicated to connecting individuals, entrepreneurs, skilled professionals, and community enterprises across industrial and construction-related sectors.",
  visionText:
    "To foster a resilient, self-reliant cooperative ecosystem where communities, industries, and construction enterprises grow together sustainably.",
  missionText:
    "To connect people, technical skills, and entrepreneurial initiatives through cooperative networking, capacity building, and shared economic opportunities.",
  contactAddress: "No. 100 Cooperative Development Mawatha, Colombo 03, Sri Lanka",
  contactPhone: "+94 11 000 0000",
  contactEmail: "info@icdcs.lk",
  officeHours: "Mon – Fri: 8:30 AM – 4:30 PM",
  registrationNo: "Update via Admin → Settings",
  establishedYear: "Sri Lanka",
  governingAct: "Cooperative Societies Law of Sri Lanka",
  announcementBanner:
    "Online membership applications are now open across all 9 provinces of Sri Lanka.",
  announcementEnabled: true,
  facebookUrl: "",
  linkedinUrl: "",
  youtubeUrl: "",
};

export const DEFAULT_DIRECTORS: DirectorItem[] = [
  {
    id: "dir-1",
    name: "Chairperson (Update Name)",
    role: "Chairperson",
    department: "Executive Board",
    category: "board",
    bio: "Provides strategic leadership, institutional direction, and oversight of ICDCS cooperative development initiatives across Sri Lanka.",
    qualifications: "Cooperative Governance & Strategic Management",
    email: "chair@icdcs.lk",
    phone: "+94 11 000 0001",
    term: "Current Term",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    order: 1,
    active: true,
  },
  {
    id: "dir-2",
    name: "Vice Chairperson (Update Name)",
    role: "Vice Chairperson",
    department: "Industry & Enterprise",
    category: "board",
    bio: "Coordinates industrial development programmes, SME linkages, and cooperative enterprise growth initiatives.",
    qualifications: "Industrial Engineering & Business Leadership",
    email: "vicechair@icdcs.lk",
    phone: "+94 11 000 0002",
    term: "Current Term",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    order: 2,
    active: true,
  },
  {
    id: "dir-3",
    name: "General Secretary (Update Name)",
    role: "General Secretary",
    department: "Administration & Governance",
    category: "board",
    bio: "Oversees official records, bylaw compliance, member admissions, and Board communications.",
    qualifications: "Public Administration & Corporate Law",
    email: "secretary@icdcs.lk",
    phone: "+94 11 000 0003",
    term: "Current Term",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    order: 3,
    active: true,
  },
  {
    id: "dir-4",
    name: "Treasurer (Update Name)",
    role: "Treasurer",
    department: "Finance & Cooperative Banking",
    category: "board",
    bio: "Manages cooperative financial stewardship, member thrift & revolving funds, and annual audit readiness.",
    qualifications: "Chartered Accounting & Cooperative Finance",
    email: "treasurer@icdcs.lk",
    phone: "+94 11 000 0004",
    term: "Current Term",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    order: 4,
    active: true,
  },
  {
    id: "gov-1",
    name: "Director – Construction (Update Name)",
    role: "Director",
    department: "Construction & Infrastructure Committee",
    category: "governing",
    bio: "Leads technical standards, trade certifications, and sustainable building initiatives for member contractors.",
    qualifications: "Civil Engineering & Project Management",
    email: "construction@icdcs.lk",
    phone: "+94 11 000 0005",
    term: "Current Term",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    order: 5,
    active: true,
  },
  {
    id: "gov-2",
    name: "Director – Community (Update Name)",
    role: "Director",
    department: "Community Enterprise & Training Committee",
    category: "governing",
    bio: "Drives regional community enterprise chapters, skills workshops, and youth & women cooperative participation.",
    qualifications: "Community Development & Entrepreneurship",
    email: "community@icdcs.lk",
    phone: "+94 11 000 0006",
    term: "Current Term",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80",
    order: 6,
    active: true,
  },
];

export const DEFAULT_BANKING_PRODUCTS: BankingProduct[] = [
  {
    id: "bank-savings",
    category: "savings",
    title: "Member Regular & Thrift Savings",
    subtitle: "Build disciplined financial security together",
    description:
      "Foundational cooperative savings accounts encouraging regular member thrift, building both individual resilience and collective lending capacity.",
    features: [
      "Low minimum opening balance tailored for members",
      "Monthly passbook and digital balance tracking",
      "Eligible for annual patronage / dividend allocation as approved",
      "Standing-order support for regular savings contributions",
    ],
    eligibility: "All approved ICDCS individual and enterprise members",
    accent: "navy",
    active: true,
  },
  {
    id: "bank-deposits",
    category: "deposits",
    title: "Fixed & Term Cooperative Deposits",
    subtitle: "Stable returns supporting community growth",
    description:
      "Flexible fixed-term deposits (3, 6, 12, and 24 months) that strengthen the society's capital base to finance productive local industries.",
    features: [
      "Multiple tenure choices with automatic renewal options",
      "Periodic or maturity payout configurations",
      "Capital deployed strictly toward ethical cooperative projects",
      "Priority eligibility for secured member credit facilities",
    ],
    eligibility: "Members and registered cooperative affiliate groups",
    accent: "gold",
    active: true,
  },
  {
    id: "bank-construction-loan",
    category: "loans",
    title: "Construction & Contractor Credit",
    subtitle: "Working capital & equipment financing",
    description:
      "Structured financing for tools, machinery, raw materials, and mobilization costs for member builders, tradespeople, and small contractors.",
    features: [
      "Phased disbursement aligned with construction milestones",
      "Flexible repayment matched to project cash-flows",
      "Group purchasing discounts on certified building supplies",
      "Technical advisory support from ICDCS industry peers",
    ],
    eligibility: "Active members meeting cooperative thrift requirements",
    accent: "burgundy",
    active: true,
  },
  {
    id: "bank-enterprise-loan",
    category: "loans",
    title: "SME & Industrial Enterprise Loans",
    subtitle: "Scaling community-owned enterprises",
    description:
      "Purpose-built credit facilities helping artisans, workshops, and local manufacturers expand production capacity and access wider markets.",
    features: [
      "Working capital, raw material, and workshop upgrade support",
      "Transparent cooperative fee structure with no hidden charges",
      "Paired with bookkeeping and business mentorship sessions",
      "Supports group-guaranteed micro-enterprise lending",
    ],
    eligibility: "Entrepreneurs and cooperative enterprises in good standing",
    accent: "green",
    active: true,
  },
  {
    id: "bank-revolving-fund",
    category: "funds",
    title: "Cooperative Revolving & Emergency Fund",
    subtitle: "Mutual aid when members need it most",
    description:
      "A member-backed revolving fund model where contributions circulate continuously to support urgent livelihoods, skill tools, and micro-ventures.",
    features: [
      "Community-governed approval committee for transparency",
      "Fast-track micro-assistance for essential member needs",
      "Zero speculative exposure — strictly member-focused",
      "Annual public accountability report presented at AGM",
    ],
    eligibility: "Contributing ICDCS members per society bylaws",
    accent: "orange",
    active: true,
  },
  {
    id: "bank-digital",
    category: "digital",
    title: "Digital Cooperative Banking & Literacy",
    subtitle: "Modern tools for transparent bookkeeping",
    description:
      "Empowering members with digital receipts, online statements, QR/bank-transfer settlement guidance, and practical financial literacy workshops.",
    features: [
      "Digital member passbook and transaction history roadmap",
      "Cash-flow, invoicing, and tax-readiness workshops",
      "Youth & women entrepreneur financial inclusion clinics",
      "Transparent cooperative governance and audit education",
    ],
    eligibility: "Open to all ICDCS members and registered trainees",
    accent: "navy",
    active: true,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "cooperative-skills-hub-initiative",
    category: "Skills & Capacity",
    status: "upcoming",
    published: true,
    location: "Colombo & Regional Hubs",
    date: "2027 Q1",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Cooperative Skills & Trade Development Initiative",
      si: "සමුපකාර කුසලතා හා වෘත්තීය සංවර්ධන වැඩසටහන",
      ta: "கூட்டுறவு திறன் & தொழில் மேம்பாட்டு முயற்சி",
    },
    summary: {
      en: "Connecting construction tradespeople and industrial trainees with structured capacity-building workshops and mentorship.",
      si: "ඉදිකිරීම් ශිල්පීන් සහ කර්මාන්ත ආධුනිකයින් පුහුණු වැඩමුළු සමඟ සම්බන්ධ කිරීමේ වැඩසටහන.",
      ta: "கட்டுமான கைவினைஞர்கள் மற்றும் தொழில் பயிற்சியாளர்களை திறன் மேம்பாட்டுப் பயிற்சிகளுடன் இணைக்கும் முயற்சி.",
    },
    description: {
      en: "A structured cooperative programme designed to elevate technical standards, workplace safety, and modern construction practices among member tradespeople and emerging artisans.",
      si: "සාමාජික ශිල්පීන්ගේ තාක්ෂණික ප්‍රමිතීන් සහ නවීන ඉදිකිරීම් භාවිතයන් ඉහළ නැංවීම සඳහා නිර්මාණය කරන ලද සමුපකාර වැඩසටහනකි.",
      ta: "உறுப்பினர் கைவினைஞர்களின் தொழில்நுட்பத் தரத்தையும் நவீன கட்டுமான நடைமுறைகளையும் உயர்த்த வடிவமைக்கப்பட்ட கூட்டுறவுத் திட்டம்.",
    },
  },
  {
    id: "proj-2",
    slug: "community-enterprise-network-pilot",
    category: "Community Enterprise",
    status: "ongoing",
    published: true,
    location: "Islandwide",
    date: "2026 – 2027",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Community Enterprise Cooperative Network",
      si: "ප්‍රජා ව්‍යවසාය සමුපකාර ජාලය",
      ta: "சமூக நிறுவன கூட்டுறவு வலையமைப்பு",
    },
    summary: {
      en: "Linking local producers, artisans, and small-scale enterprises through shared cooperative resources and market access.",
      si: "පොදු සමුපකාර සම්පත් හරහා දේශීය නිෂ්පාදකයින් සහ කුඩා ව්‍යවසායන් සම්බන්ධ කිරීම.",
      ta: "பகிரப்பட்ட கூட்டுறவு வளங்கள் மூலம் உள்ளூர் உற்பத்தியாளர்கள் மற்றும் சிறு நிறுவனங்களை இணைத்தல்.",
    },
    description: {
      en: "Empowering community-owned enterprises by pooling procurement, shared logistics, and collective market linkages across regional cooperative chapters.",
      si: "ප්‍රාදේශීය සමුපකාර ඒකක හරහා ප්‍රජා ව්‍යවසායන් සවිබල ගැන්වීම.",
      ta: "பிராந்திய கூட்டுறவு பிரிவுகள் மூலம் சமூகத்திற்குச் சொந்தமான நிறுவனங்களை வலுப்படுத்துதல்.",
    },
  },
  {
    id: "proj-3",
    slug: "sustainable-construction-materials-forum",
    category: "Construction Development",
    status: "upcoming",
    published: true,
    location: "Kandy & Colombo",
    date: "2027 Q2",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Sustainable Construction & Industry Forum",
      si: "තිරසාර ඉදිකිරීම් හා කර්මාන්ත සංසදය",
      ta: "நிலையான கட்டுமானம் & தொழில் மன்றம்",
    },
    summary: {
      en: "A knowledge-sharing platform for construction professionals, engineers, and sustainable material suppliers.",
      si: "ඉදිකිරීම් වෘත්තිකයින් සහ සැපයුම්කරුවන් සඳහා දැනුම හුවමාරු වේදිකාව.",
      ta: "கட்டுமான நிபுணர்கள் மற்றும் சப்ளையர்களுக்கான அறிவுப் பகிர்வு தளம்.",
    },
    description: {
      en: "Bringing together industry leaders, cooperative builders, and green-material innovators to advance resilient infrastructure.",
      si: "තිරසාර යටිතල පහසුකම් ප්‍රවර්ධනය කිරීම සඳහා කර්මාන්ත නායකයින් එක්රැස් කිරීම.",
      ta: "நிலையான உள்கட்டமைப்பை மேம்படுத்த தொழில் தலைவர்களை ஒன்றிணைத்தல்.",
    },
  },
];

export const DEFAULT_NEWS: NewsItem[] = [
  {
    id: "news-1",
    slug: "icdcs-digital-platform-launch-notice",
    category: "Announcement",
    date: "2026-12-31",
    published: true,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "ICDCS Official Digital Platform & Membership Portal",
      si: "ICDCS නිල ඩිජිටල් වේදිකාව සහ සාමාජිකත්ව ද්වාරය",
      ta: "ICDCS உத்தியோகபூர்வ டிஜிட்டல் தளம் & உறுப்புரிமை போர்டல்",
    },
    excerpt: {
      en: "Our multilingual web platform and online membership application system are now live for applicants across Sri Lanka.",
      si: "බහුභාෂා ICDCS වෙබ් වේදිකාව සහ මාර්ගගත සාමාජිකත්ව අයදුම්පත් පද්ධතිය දැන් සක්‍රීයයි.",
      ta: "பன்மொழி ICDCS இணைய தளம் மற்றும் ஆன்லைன் உறுப்புரிமை விண்ணப்ப முறைமை இப்போது நேரலையில் உள்ளது.",
    },
    content: {
      en: "Individuals, entrepreneurs, and organizations can now explore ICDCS initiatives and submit membership applications online in English, Sinhala, or Tamil.",
      si: "පුද්ගලයින්ට, ව්‍යවසායකයින්ට සහ සංවිධානවලට ඉංග්‍රීසි, සිංහල හෝ දෙමළ භාෂාවෙන් මාර්ගගතව සාමාජිකත්වය සඳහා අයදුම් කළ හැක.",
      ta: "தனிநபர்கள், தொழில்முனைவோர் மற்றும் அமைப்புகள் ஆங்கிலம், சிங்களம் அல்லது தமிழில் ஆன்லைனில் உறுப்புரிமைக்கு விண்ணப்பிக்கலாம்.",
    },
  },
  {
    id: "news-2",
    slug: "call-for-cooperative-participation",
    category: "Notice",
    date: "2026-12-30",
    published: true,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Invitation for Cooperative Membership Inquiries",
      si: "සමුපකාර සාමාජිකත්ව විමසීම් සඳහා ආරාධනය",
      ta: "கூட்டுறவு உறுப்புரிமை விசாரணைகளுக்கான அழைப்பு",
    },
    excerpt: {
      en: "Individuals, entrepreneurs, and industry participants may submit membership applications online for administrative review.",
      si: "පුද්ගලයින්ට, ව්‍යවසායකයින්ට සහ කර්මාන්ත හවුල්කරුවන්ට මාර්ගගතව සාමාජිකත්ව අයදුම්පත් ඉදිරිපත් කළ හැක.",
      ta: "தனிநபர்கள், தொழில்முனைவோர் மற்றும் தொழில் பங்கேற்பாளர்கள் ஆன்லைனில் உறுப்புரிமை விண்ணப்பங்களைச் சமர்ப்பிக்கலாம்.",
    },
    content: {
      en: "All membership applications are reviewed by the ICDCS administration in accordance with cooperative society bylaws.",
      si: "සියලුම අයදුම්පත් සමුපකාර සමිති ව්‍යවස්ථාවට අනුකූලව ICDCS පරිපාලනය විසින් සමාලෝචනය කරනු ලැබේ.",
      ta: "அனைத்து விண்ணப்பங்களும் கூட்டுறவு சங்க விதிகளின்படி ICDCS நிர்வாகத்தால் மதிப்பாய்வு செய்யப்படுகின்றன.",
    },
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "ICDCS Official Brand Identity",
    category: "Brand",
    src: "/images/icdcs-logo.jpg",
    caption: "Official emblem of the Industries and Construction Development Cooperative Society",
    published: true,
  },
  {
    id: "gal-2",
    title: "Construction & Infrastructure Development",
    category: "Construction",
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    caption: "Modern engineering and skilled trades working collaboratively",
    published: true,
  },
  {
    id: "gal-3",
    title: "Cooperative Teamwork & Planning",
    category: "Community",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    caption: "Collective planning and knowledge sharing across community enterprises",
    published: true,
  },
  {
    id: "gal-4",
    title: "Industrial Engineering & Manufacturing",
    category: "Industry",
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
    caption: "Technical innovation powering cooperative industrial initiatives",
    published: true,
  },
  {
    id: "gal-5",
    title: "Leadership & Cooperative Forum",
    category: "Events",
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    caption: "Strategic governance workshops and stakeholder engagement",
    published: true,
  },
  {
    id: "gal-6",
    title: "Modern Cooperative Workspace",
    category: "Events",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    caption: "Collaborative hub supporting member entrepreneurs",
    published: true,
  },
  {
    id: "gal-7",
    title: "Sustainable Building Architecture",
    category: "Construction",
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
    caption: "Resilient infrastructure supporting regional progress",
    published: true,
  },
  {
    id: "gal-8",
    title: "Cooperative Financial Planning",
    category: "Community",
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    caption: "Transparent thrift, credit, and cooperative financial stewardship",
    published: true,
  },
  {
    id: "gal-9",
    title: "Skilled Craftsmanship & Workshop",
    category: "Industry",
    src: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80",
    caption: "Empowering local manufacturing and artisan cooperatives",
    published: true,
  },
];

// Aliases for backward compatibility
export const PLACEHOLDER_PROJECTS = DEFAULT_PROJECTS;
export const PLACEHOLDER_NEWS = DEFAULT_NEWS;
