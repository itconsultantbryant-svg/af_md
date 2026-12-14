export interface LaunchedProduct {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  url: string;
  logo: string;
  summary: string;
  description: string;
  features: string[];
  audiences: string[];
  highlights: string[];
}

export const launchedProducts: LaunchedProduct[] = [
  {
    slug: "careerscope",
    name: "CareerScope",
    tagline: "Transforming Career Guidance and Counseling",
    category: "Education Technology",
    status: "Live",
    url: "https://www.careerscope.site",
    logo: "/careerscope_logo.jpeg",
    summary:
      "An online career counseling and guidance platform that helps high school students in Grades 10–12 discover their interests, identify suitable career paths, and make informed decisions before graduation.",
    description:
      "CareerScope connects students with professional counselors and personalized guidance through flexible online access. Students can explore careers at their own pace, understand their strengths, and get the support they need to plan life after school with confidence. The platform is built to help students make informed decisions about their future instead of navigating career choices without proper guidance.",
    features: [
      "One-on-one career counseling and coaching with professional counselors",
      "Personalized career guidance and recommendations",
      "Self-paced learning and career exploration",
      "Flexible online access based on student schedules",
      "Support for students transitioning from school into wider society",
    ],
    audiences: [
      "High school students in Grades 10–12",
      "Schools and counseling departments",
      "Parents and guardians",
    ],
    highlights: ["Grades 10–12", "1-on-1 counseling", "Flexible online access"],
  },
  {
    slug: "novixa-ai",
    name: "Novixa AI",
    tagline: "Intelligent Business Operations and Automation",
    category: "AI Business Platform",
    status: "Live",
    url: "https://www.novixaai.site",
    logo: "/novixa_logo.png",
    summary:
      "Novixa AI brings AI employees, financial management, approvals, workflows, and customer operations into one intelligent workspace.",
    description:
      "Designed for businesses, companies, and organizations, Novixa AI simplifies operations, automates administrative tasks, manages resources, and helps teams make better-informed decisions. AI employees work alongside your team, interact with organizational records, and provide context-aware assistance while owners and managers retain oversight of operations.",
    features: [
      "AI employees that assist with everyday business operations",
      "Financial activities and records managed in one place",
      "Automated workflows, approvals, and routine tasks",
      "Context-aware assistance from organizational records",
      "Task delegation with management oversight",
    ],
    audiences: [
      "Businesses and companies",
      "Operations and finance teams",
      "Organizations scaling with AI",
    ],
    highlights: ["AI employees", "Workflow automation", "One workspace"],
  },
  {
    slug: "market-junction",
    name: "Market Junction",
    tagline: "Connecting Businesses to More Customers",
    category: "E-commerce Marketplace",
    status: "Live",
    url: "https://marketjunctionlib.store",
    logo: "/market_junction_logo.png",
    summary:
      "An e-commerce marketplace that gives businesses, retailers, and individual sellers greater visibility and access to more customers.",
    description:
      "Market Junction helps Liberian businesses create online stores, upload products, and connect with buyers through a modern marketplace. Its AI-powered shopping assistant lets customers describe what they need, find suitable items, add products to their cart, complete checkout, and track orders until delivery. Real-time payments through MTN Mobile Money, Orange Money, and Visa Card make online shopping more accessible and convenient.",
    features: [
      "Create accounts and launch online stores",
      "Upload and manage product catalogs",
      "AI-powered shopping assistant",
      "Search, cart, checkout, and order tracking",
      "Real-time payments through MTN Mobile Money, Orange Money, and Visa Card",
    ],
    audiences: [
      "Businesses and retailers",
      "Individual sellers",
      "Liberian shoppers",
    ],
    highlights: [
      "AI shopping assistant",
      "Mobile Money + Visa",
      "More customers",
    ],
  },
];

export interface ProductFaq {
  question: string;
  answer: string;
}

export const productFaqs: ProductFaq[] = [
  {
    question: "What products has AfriMind Tech&AI Consulting Agency launched?",
    answer:
      "AfriMind has launched three live products: CareerScope, an online career guidance and counseling platform for high school students in Grades 10–12; Novixa AI, an intelligent workspace for business operations and automation; and Market Junction, an e-commerce marketplace with an AI-powered shopping assistant.",
  },
  {
    question: "Where can I try AfriMind's launched products?",
    answer:
      "Each product is live and linked from this page. Use the Visit Live Product button on any product card to open its website in a new tab: careerscope.site for CareerScope, novixaai.site for Novixa AI, and marketjunctionlib.store for Market Junction.",
  },
  {
    question: "Who is CareerScope for?",
    answer:
      "CareerScope is built for high school students in Grades 10–12 who want to discover their interests, identify suitable career paths, and make informed decisions before graduating. Students get one-on-one counseling with professional counselors, personalized career recommendations, and flexible self-paced online access.",
  },
  {
    question: "What can Novixa AI do for my business?",
    answer:
      "Novixa AI brings AI employees, financial management, approvals, workflows, and customer operations into one intelligent workspace. It helps businesses automate administrative tasks, manage resources, delegate work while keeping management oversight, and get context-aware assistance from organizational records.",
  },
  {
    question: "How does Market Junction help buyers and sellers?",
    answer:
      "Market Junction lets businesses, retailers, and individual sellers create accounts, open online stores, upload products, and reach more customers. Buyers can use the AI-powered shopping assistant to search for products, add items to a cart, complete checkout, and track orders until delivery. The platform supports real-time payments through MTN Mobile Money, Orange Money, and Visa Card.",
  },
  {
    question: "Where is AfriMind Tech&AI Consulting Agency located?",
    answer:
      "AfriMind Tech&AI Consulting Agency is headquartered in Monrovia, Liberia, and works with businesses, governments, NGOs, and organizations across Africa and worldwide.",
  },
];
