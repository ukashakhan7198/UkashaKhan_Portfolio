import {
  Bug,
  Code,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  Monitor,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* --------------------------------------------------------------------------
   Site-level information.
   All values below are copied from the original static site.
   Replace `linkedin` with the full profile URL when it is available.
   -------------------------------------------------------------------------- */

export const site = {
  name: "Ukasha Khan",
  role: "Full Stack Developer",
  title: "Ukasha Khan | Full Stack PHP Laravel & Next.js Developer",
  description:
    "Ukasha Khan is a premium Full Stack PHP Laravel and Next.js Developer with 3+ years of experience building scalable web applications, REST APIs, admin dashboards, and custom websites.",
  keywords:
    "Ukasha Khan, Laravel Developer, PHP Developer, Next.js Developer, Web Developer Karachi, Full Stack Developer, REST APIs, Database Design, Responsive Design",
  url: "https://ukasha-khan-portfolio.vercel.app/",
  ogImage: "/assets/ukasha_profile.jpg",
  email: "ukashakhan7198@gmail.com",
  phone: "+92 317 3939493",
  phoneHref: "tel:+923173939493",
  location: "Karachi, Sindh, Pakistan",
  github: "https://github.com/Ukashakhan",
  linkedin: "https://www.linkedin.com",
} as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

/* --------------------------------------------------------------------------
   Hero and about
   -------------------------------------------------------------------------- */

export const hero = {
  badge: "Available for Freelance & Full-time Roles",
  titleLead: "Building Powerful Web Applications with",
  typingWords: ["Laravel & Next.js", "Scalable APIs", "Modern PHP", "Clean Architecture"],
  subtitle:
    "I am Ukasha Khan, a Full Stack PHP Laravel Developer with 3+ years of experience building scalable web applications, modern websites, REST APIs, dashboards, and business solutions.",
  tech: ["Laravel", "PHP", "Next.js", "JavaScript", "MySQL", "Tailwind CSS", "Bootstrap", "Git & GitHub"],
} as const;

export const about = {
  title: "Crafting Clean Code & Robust Architectures",
  paragraphs: [
    "With over 3 years of hands-on experience, I specialize in developing high-performance, secure, and maintainable web applications using PHP Laravel and Next.js. I thrive in transforming complex business challenges into simple, elegant digital systems.",
    "My focus is always on clean code conventions, scalability, responsive design, and solid authorization structures. Whether design concepts call for heavy SQL database normalization or sleek frontend modular states, I bridge the gap with architectural excellence.",
  ],
  facts: [
    { label: "Role", value: "Full Stack Developer" },
    { label: "Experience", value: "3+ Years" },
    { label: "Focus", value: "Laravel · Next.js · MySQL" },
    { label: "Location", value: "Karachi, Pakistan" },
  ],
} as const;

/* --------------------------------------------------------------------------
   Experience
   -------------------------------------------------------------------------- */

export const experience = {
  date: "July 2023 – July 2026",
  position: "PHP Laravel Developer",
  company: "Techhize Software Solution & Consultancy",
  responsibilities: [
    "Developing high-performance MVC web applications using Laravel.",
    "Implementing robust RESTful APIs for Next.js applications and WordPress platforms.",
    "Building secure user authentication & authorization protocols.",
    "Integrating standard payment gateways (Stripe, PayPal, Local channels).",
    "Designing optimized MySQL databases and running caching via Redis.",
    "Maintaining source code version control systems with Git and GitHub.",
  ],
  tags: ["Laravel", "Next.js", "MySQL", "Redis", "APIs"],
} as const;

/* --------------------------------------------------------------------------
   Skills — categories only, no invented percentages
   -------------------------------------------------------------------------- */

export interface SkillCategory {
  name: string;
  icon: LucideIcon;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    name: "Programming",
    icon: Code2,
    items: ["PHP", "JavaScript", "HTML5", "CSS3"],
  },
  {
    name: "Frameworks",
    icon: Layers,
    items: ["Laravel", "Next.js", "Tailwind CSS", "WordPress"],
  },
  {
    name: "Tools & Database",
    icon: Database,
    items: ["MySQL", "Git & GitHub", "Composer", "XAMPP / VS Code"],
  },
  {
    name: "Core Skills",
    icon: Cpu,
    items: ["REST APIs", "MVC Architecture", "Auth & Security", "Performance Optimization"],
  },
];

/* --------------------------------------------------------------------------
   Projects — all public projects from the original site.
   The original "demo" links pointed to the portfolio itself, so they were
   removed. Every card links to the real GitHub profile.
   -------------------------------------------------------------------------- */

export type ProjectCategory = "laravel" | "nextjs" | "wordpress";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  image: string;
  tags: string[];
  link: string;
  linkLabel: string;
}

export const projectFilters = [
  { id: "all", label: "All Projects" },
  { id: "laravel", label: "Laravel" },
  { id: "nextjs", label: "Next.js" },
  { id: "wordpress", label: "WordPress" },
] as const;

export const projects: Project[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    description:
      "A premium online marketplace featuring real-time product catalogs, Stripe billing systems, coupon management, and multi-tier checkout streams.",
    category: "laravel",
    categoryLabel: "Laravel",
    image: "/assets/p_ecommerce.png",
    tags: ["Laravel", "Stripe", "MySQL", "Bootstrap"],
    link: site.github,
    linkLabel: "View code",
  },
  {
    id: "school",
    title: "School Management System",
    description:
      "Complete administrative platform managing student profiles, grade sheets, attendance tracking, secure portals, and email alert sequences.",
    category: "laravel",
    categoryLabel: "Laravel",
    image: "/assets/p_school.png",
    tags: ["Laravel", "Alpine.js", "Tailwind CSS", "MySQL"],
    link: site.github,
    linkLabel: "View code",
  },
  {
    id: "business",
    title: "Business Website",
    description:
      "An elegant corporate consultant site offering page animations, interactive contact systems, service guides, and professional company branding.",
    category: "wordpress",
    categoryLabel: "WordPress",
    image: "/assets/p_business.png",
    tags: ["WordPress", "Elementor Pro", "PHP", "CSS3"],
    link: site.github,
    linkLabel: "View details",
  },
  {
    id: "dashboard",
    title: "Admin Dashboard",
    description:
      "A premium SaaS controller displaying live charting, user roles, security audits, database status metrics, and custom filter configurations.",
    category: "nextjs",
    categoryLabel: "Next.js",
    image: "/assets/p_dashboard.png",
    tags: ["Next.js", "React", "Chart.js", "Tailwind"],
    link: site.github,
    linkLabel: "View code",
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    description:
      "Premium interactive portfolio displaying project catalogs, custom cursor glowing trails, glassmorphic layout assets, and smooth page reveals.",
    category: "nextjs",
    categoryLabel: "Next.js",
    image: "/assets/p_portfolio.png",
    tags: ["Next.js", "React", "CSS3", "GSAP"],
    link: site.github,
    linkLabel: "View code",
  },
  {
    id: "property",
    title: "Property Management System",
    description:
      "A CRM for real estate agents detailing listings database, client lead records, schedule meetings calendar, and tenant agreements generator.",
    category: "laravel",
    categoryLabel: "Laravel",
    image: "/assets/p_property.png",
    tags: ["Laravel", "PHP", "MySQL", "Tailwind"],
    link: site.github,
    linkLabel: "View code",
  },
  {
    id: "restaurant",
    title: "Restaurant Website",
    description:
      "A fast gourmet ordering platform displaying beautiful culinary images, cart modifiers, order tracking updates, and card transaction tools.",
    category: "nextjs",
    categoryLabel: "Next.js",
    image: "/assets/p_restaurant.png",
    tags: ["Next.js", "Tailwind CSS", "Stripe", "Node.js"],
    link: site.github,
    linkLabel: "View code",
  },
];

/* --------------------------------------------------------------------------
   Services
   -------------------------------------------------------------------------- */

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    title: "Laravel Web Development",
    description:
      "Clean, secure, and robust MVC applications optimized for scalability and modular maintainability.",
    icon: Code,
  },
  {
    title: "Custom Web Applications",
    description:
      "Bespoke software solutions built exactly around your company's operational requirements and logic.",
    icon: Layers,
  },
  {
    title: "REST API Development",
    description:
      "Lightweight, highly documentable APIs with bulletproof OAuth/JWT authentication structures.",
    icon: Cpu,
  },
  {
    title: "Admin Dashboard Development",
    description:
      "Clean backoffice panels complete with custom charting, user role security, and CSV reports exporters.",
    icon: LayoutDashboard,
  },
  {
    title: "Website Maintenance",
    description:
      "Regular security audits, dependencies updating, and backup installations to keep web services active.",
    icon: Wrench,
  },
  {
    title: "Next.js Frontend Development",
    description:
      "Lightning-fast React web portals offering SEO advantages, Server-Side Rendering (SSR), and fluid motion.",
    icon: Monitor,
  },
  {
    title: "WordPress Development",
    description:
      "Stunning CMS pages customized with Elementor, specialized hooks, custom page templates, and speed boosts.",
    icon: Globe,
  },
  {
    title: "Responsive Website Design",
    description:
      "Pixel-perfect fluid layouts adjusting perfectly across smartphones, tablets, laptops, and large screens.",
    icon: Smartphone,
  },
  {
    title: "Database Design",
    description:
      "Relational database architectures configured for normalized storage, indexing, and minimal query delays.",
    icon: Database,
  },
  {
    title: "Bug Fixing & Optimization",
    description:
      "In-depth system profiling, locating bottlenecks, solving script bugs, and executing caching algorithms.",
    icon: Bug,
  },
];

/* --------------------------------------------------------------------------
   Values (original "Why Hire Me" section)
   -------------------------------------------------------------------------- */

export const values = [
  {
    title: "3+ Years Experience",
    description:
      "Years of building corporate apps, solving database issues, and developing custom admin controls.",
  },
  {
    title: "Clean Code",
    description:
      "Sticking strictly to PSR standards, component-based architectures, and self-documenting methods.",
  },
  {
    title: "Fast Performance",
    description:
      "Executing Redis cache strategies, asset optimizations, and optimized database queries.",
  },
  {
    title: "Responsive Design",
    description:
      "Structuring layouts via Flexbox/CSS Grid to deliver responsive performance on every screens size.",
  },
  {
    title: "Modern UI",
    description:
      "Leveraging sleek styling trends, dark themes, and glassmorphism elements matching global standards.",
  },
  {
    title: "Secure Applications",
    description:
      "Guarding software systems against XSS, SQL-injection, and implementing thorough role authorization schemes.",
  },
  {
    title: "REST APIs",
    description:
      "Providing stable API links that bridge frontend apps with servers under secure tokens.",
  },
  {
    title: "Reliable Support",
    description:
      "Assisting clients through smooth handovers, detailed manuals, and direct deployment maintenance help.",
  },
] as const;

export const footerCopy = "© 2026 Ukasha Khan. All rights reserved. Designed with precision.";
