export const profile = {
  name: "Bhargav D. Kacha",
  shortName: "Bhargav Kacha",
  title: "Senior Laravel Developer | PHP Developer | Full-Stack Web Developer",
  experience: "7+ Years",
  location: "Ahmedabad, Gujarat, India",
  phone: "+91 9512172028",
  phoneHref: "tel:+919512172028",
  email: "bhargav.d.kacha@gmail.com",
  linkedin: "https://linkedin.com/in/bhargav-d-kacha",
  github: "https://github.com/bhargav-d-kacha",
  company: "EsparkBiz Technologies Pvt. Ltd.",
  resumeUrl: "/resume/Bhargav-D-Kacha-Resume.pdf",
  resumeFileName: "Bhargav-D-Kacha-Resume.pdf",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type Job = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  responsibilities: string[];
};

export const experience: Job[] = [
  {
    company: "EsparkBiz Technologies Pvt. Ltd.",
    title: "Senior Software Developer",
    location: "Ahmedabad, Gujarat, India",
    start: "February 2025",
    end: "Present",
    current: true,
    responsibilities: [
      "Architected and maintained the GW Electric platform using Core PHP, Laravel, and MySQL.",
      "Directed an AI-assisted migration of core workflows to React, NestJS, and PostgreSQL using Cursor AI.",
      "Designed scalable RESTful APIs, business logic, and transactional database schemas.",
      "Managed AWS infrastructure, including EC2, S3, RDS, and CloudWatch.",
      "Worked with Microsoft Azure, automated CI/CD pipelines, Supervisor queue workers, and scalable media storage.",
      "Led technical architecture discussions, solution design, sprint estimations, code reviews, and developer mentoring.",
    ],
  },
  {
    company: "Kudosintech Software Pvt. Ltd.",
    title: "Senior Software Developer",
    location: "Ahmedabad, Gujarat, India",
    start: "May 2023",
    end: "January 2025",
    responsibilities: [
      "Architected and developed full-stack applications using Laravel and Next.js.",
      "Developed RESTful APIs and asynchronous background jobs using Laravel Queues.",
      "Worked on event ticketing, real-time project management, and business workflow applications.",
      "Optimized MySQL queries, indexing strategies, and Redis caching.",
      "Used atomic database transactions to maintain data consistency.",
      "Configured AWS EC2, S3, RDS, and CI/CD deployment workflows.",
      "Participated in technical estimations, code reviews, and mentoring.",
    ],
  },
  {
    company: "Cypherox Technologies",
    title: "Laravel Developer",
    location: "Rajkot, Gujarat, India",
    start: "June 2021",
    end: "April 2023",
    responsibilities: [
      "Developed and maintained production applications using Laravel, Symfony, and WordPress.",
      "Built custom modules, RESTful APIs, and third-party integrations.",
      "Worked on application business logic, reliability, debugging, and maintenance.",
    ],
  },
  {
    company: "Hashcrypt Technologies",
    title: "Software Developer",
    location: "Rajkot, Gujarat, India",
    start: "April 2019",
    end: "May 2021",
    responsibilities: [
      "Developed and maintained applications using Core PHP, Laravel, and CodeIgniter.",
      "Worked on approximately six months of dedicated CodeIgniter maintenance and feature development.",
      "Performed feature development, systematic debugging, SQL query tuning, and application support.",
    ],
  },
];

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend & Frameworks",
    items: [
      "PHP", "Core PHP", "Laravel", "CodeIgniter", "Symfony", "WordPress", "NestJS", "Node.js",
      "MVC Architecture", "Laravel Reverb", "WebSockets", "Laravel Queues", "Laravel Horizon",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Technologies",
    items: ["React", "Next.js", "Vue 3", "JavaScript ES6+", "jQuery", "HTML5", "CSS3", "AJAX", "JSON"],
  },
  {
    id: "database",
    title: "Database, Caching & Performance",
    items: [
      "MySQL", "PostgreSQL", "Redis", "Relational Database Design", "Schema Modeling", "Indexing",
      "Query Optimization", "Caching Strategies", "Database Transactions", "Performance Tuning",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    items: [
      "AWS EC2", "S3", "RDS", "IAM", "CloudWatch", "Microsoft Azure", "Nginx", "Apache", "Supervisor",
      "Cloud Deployment Automation",
    ],
  },
  {
    id: "apis",
    title: "APIs & Integrations",
    items: [
      "RESTful APIs", "Webhooks", "OAuth2", "JWT", "Amazon Seller Partner API", "Facebook Graph API",
      "Google Analytics API", "Sumsub KYC API", "Keepa", "Doba",
    ],
  },
  {
    id: "devops",
    title: "Tools & DevOps",
    items: [
      "Git", "GitLab", "Bitbucket", "Docker", "Kubernetes (Foundational)", "CI/CD Pipelines", "PHPUnit",
      "Jira", "ClickUp", "Trello", "Notion", "Agile/Scrum",
    ],
  },
  {
    id: "engineering",
    title: "Software Engineering",
    items: [
      "System Design", "SOLID Principles", "Design Patterns", "DRY", "KISS", "YAGNI", "Clean Code",
      "Reusable Components", "Code Reviews", "Technical Estimations", "Developer Mentoring",
    ],
  },
  {
    id: "ai",
    title: "AI-Assisted Development",
    items: ["Cursor AI", "AGENT.md", "SKILL.md workflows", "AI-assisted code review and validation"],
  },
];

export type Project = {
  name: string;
  category: string;
  summary: string;
  contribution: string;
  tech: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    name: "GW Electric",
    category: "Production web platform",
    summary:
      "A production web platform serving residential, commercial, and industrial electrical customers.",
    contribution:
      "Architected and maintained the Laravel and MySQL platform, and led an AI-assisted migration of core workflows to React, NestJS, and PostgreSQL.",
    tech: ["Core PHP", "Laravel", "MySQL", "PostgreSQL", "React", "NestJS"],
    url: "https://gweusa.com/",
  },
  {
    name: "Ontour Ticket",
    category: "Event ticketing",
    summary:
      "An end-to-end event ticket booking platform supporting organizer event creation and vendor ticket booking.",
    contribution:
      "Developed dynamic platform fee calculations, order cancellation, and automated refund workflows, using atomic database transactions to prevent double-booking.",
    tech: ["Laravel", "Next.js", "MySQL", "Redis"],
  },
  {
    name: "Project Management System",
    category: "Real-time collaboration",
    summary:
      "A collaborative task and project tracking application with Kanban and list-based workflows inspired by Trello and Asana.",
    contribution:
      "Built the application and implemented real-time updates using Laravel Reverb, WebSockets, and background queues.",
    tech: ["Laravel 11", "Next.js", "Laravel Reverb", "WebSockets"],
  },
  {
    name: "Profitzon Panel",
    category: "Marketplace automation",
    summary:
      "Marketplace automation for product and ASIN collection, dynamic pricing, filtering, fee calculation, user allocation, and order management.",
    contribution:
      "Developed the automation workflows and integrated Python scraping with queued batch processing.",
    tech: ["Laravel", "Python", "MySQL", "Laravel Queues", "Amazon Seller Partner API"],
  },
  {
    name: "Digital Marketing Analytics Platform",
    category: "Marketing workflows",
    summary:
      "A marketing workflow application for campaign management, advertising management, and performance analysis.",
    contribution:
      "Integrated Facebook Graph API for campaign and advertising management and Google Analytics API for performance analysis.",
    tech: ["Laravel", "Facebook Graph API", "Google Analytics API"],
  },
  {
    name: "E-Commerce Platform",
    category: "E-commerce",
    summary: "An online store covering catalog management, shopping cart, checkout, and order processing.",
    contribution:
      "Developed product, category, brand, taxonomy, and attribute management modules along with cart, checkout, and order processing workflows.",
    tech: ["Laravel 9", "Vue 3", "MySQL"],
  },
  {
    name: "Tonies First – KYC Verification",
    category: "Identity verification",
    summary: "A customer verification workflow for automated identity verification and bank compliance checks.",
    contribution: "Implemented the Symfony-based verification workflow integrated with Sumsub.",
    tech: ["Symfony", "PHP", "Sumsub API"],
  },
  {
    name: "Dolphin Services – Fleet Management",
    category: "Fleet management",
    summary:
      "A vehicle management system covering booking, service scheduling, annual premium and insurance tracking, inventory, driver logs, and fuel consumption.",
    contribution: "Developed and maintained the system across its booking, scheduling, and tracking modules.",
    tech: ["CodeIgniter", "PHP", "MySQL"],
  },
  {
    name: "Corporate Web Platform",
    category: "WordPress maintenance",
    summary: "A production WordPress platform requiring ongoing feature work and maintenance.",
    contribution: "Delivered custom feature enhancements, theme and plugin updates, and ongoing maintenance.",
    tech: ["WordPress", "PHP", "MySQL"],
  },
];

export const expertise = [
  { title: "Backend Application Architecture", detail: "Core PHP, Laravel, Symfony, CodeIgniter, NestJS" },
  { title: "RESTful API Development", detail: "Business logic, versioned endpoints, OAuth2 and JWT" },
  { title: "Database Design & Optimization", detail: "MySQL, PostgreSQL, schema modeling, indexing" },
  { title: "Third-Party API Integrations", detail: "Amazon SP-API, Facebook Graph, Google Analytics, Sumsub" },
  { title: "Asynchronous Queue Processing", detail: "Laravel Queues, Horizon, Supervisor workers" },
  { title: "Redis Caching", detail: "Caching strategies and performance tuning" },
  { title: "Cloud Infrastructure & Deployment", detail: "AWS EC2, S3, RDS, CloudWatch, Azure, CI/CD" },
  { title: "Real-Time Applications", detail: "Laravel Reverb and WebSockets" },
  { title: "System Design", detail: "SOLID principles, design patterns, solution design" },
  { title: "Legacy Application Maintenance", detail: "Core PHP and CodeIgniter feature work and support" },
  { title: "Code Reviews & Mentoring", detail: "Reviews, sprint estimations, developer mentoring" },
];

export const education = [
  {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "LE College, Morbi",
    result: "CGPA: 7.3",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Shree S V Virani High School (GSEB)",
    result: "Percentage: 65%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Om Vidhyalay (GSEB)",
    result: "Percentage: 78%",
  },
];
