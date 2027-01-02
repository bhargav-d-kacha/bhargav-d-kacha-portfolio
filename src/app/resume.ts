// All portfolio content lives here and feeds the resume PDF in src/CV.
// After an edit, run `npm run resume` to regenerate the PDF.
// In text: **keyword** is bold, ==result== gets the animated highlight.
export type Point = { label: string; text: string };
export type Project = {
  name: string; kind: string; url?: string; linkText?: string; note?: string;
  repo?: string; tech: string[]; points: Point[];
};
export type Job = { title: string; company: string; place: string; start: string; end: string; dates: string; points: Point[] };

export const person = {
  name: "Bhargav D Kacha",
  title: "Senior Full-Stack Developer",
  stack: "PHP, Laravel, MySQL, Vue.js 3, Next.js, React.js, PostgreSQL, Python, NestJS, AWS, AI & RAG",
  location: "Ahmedabad, Gujarat, India",
  availability: "Remote | Immediate Joiner",
  phone: "+91 9512172028",
  phoneHref: "tel:+919512172028",
  email: "bhargav.d.kacha@gmail.com",
  portfolio: "https://bhargav-portfolio-self.vercel.app/",
  linkedin: "https://linkedin.com/in/bhargav-d-kacha",
  github: "https://github.com/bhargav-d-kacha",
};

export const summary =
  "Senior Full-Stack Developer with **7+ years of experience** building multi-tenant SaaS, event ticketing and Amazon marketplace platforms with **PHP, Laravel, Vue.js, Next.js, React.js, Node.js and NestJS**. Strong in high-traffic REST APIs, Redis caching, queues, safe concurrent transactions and **Python automation**. Leads a 3-member team and builds AI features with **AWS Bedrock, OCR and Retrieval-Augmented Generation (RAG)**.";

export const highlights = [
  ["No Duplicate Payments", "Stripe with Idempotency Key"],
  ["Millions of Products", "Processed daily in queues"],
  ["Thousands of Bookings", "Per event at peak season"],
  ["40+ REST APIs", "Optimized with Redis caching"],
];

// The number is how many leading skills are bold, as in the resume.
export const skills: [string, string[], number][] = [
  ["Backend & APIs", ["PHP", "Laravel", "Symfony", "CodeIgniter", "Node.js", "NestJS", "Python", "REST API Design", "OAuth2", "JWT", "WebSockets"], 7],
  ["Frontend", ["Vue.js 3", "Next.js", "React.js", "TypeScript", "JavaScript (ES6+)", "Pinia", "Redux", "Inertia.js", "Tailwind CSS", "HTML5", "CSS3"], 4],
  ["AI & RAG", ["RAG", "Laravel AI SDK", "Laravel MCP (Model Context Protocol)", "Laravel Boost", "AWS Bedrock", "OCR", "Vector Search", "Embeddings", "Google Gemini API"], 6],
  ["AI Tools", ["Cursor AI", "OpenAI ChatGPT", "Claude", "Codex"], 4],
  ["Databases & Performance", ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Laravel Clockwork", "Indexing", "Query Optimization", "Row Locking"], 5],
  ["Cloud & DevOps", ["AWS (EC2, S3, RDS, IAM, CloudWatch)", "GCP (Cloud SQL, Cloud Storage)", "Docker", "CI/CD", "GitHub Actions", "Nginx", "Git"], 4],
  ["Integrations (8 third-party APIs)", ["Stripe", "Amazon SP-API", "Facebook Graph API", "Google Analytics API", "Sage", "Miter", "Keepa", "Doba"], 4],
  ["Testing & Process", ["PHPUnit", "Pest", "Automated Testing", "Code Reviews", "Agile/Scrum", "Jira"], 3],
];

export const clientProjects: Project[] = [
  {
    name: "OnTour Tickets", kind: "Event Ticketing Platform", url: "https://ontourtickets.us", linkText: "ontourtickets.us",
    tech: ["PHP", "Laravel", "Next.js", "TypeScript", "MySQL", "Redis", "Stripe", "Laravel Horizon", "GCP"],
    points: [
      { label: "Booking Platform", text: "Built event, ticket inventory, booking, order, cancellation and refund features for organizers and vendors, handling ==thousands of bookings per event== in the November and December peaks." },
      { label: "Double-Selling Prevention", text: "Used **transactions and row locking (lockForUpdate)** so two vendors cannot sell one ticket." },
      { label: "Duplicate Payment Prevention", text: "Used an **Idempotency Key** with **Stripe**, so a retried request ==never charges or orders twice==." },
      { label: "API Optimization", text: "Profiled **40+ APIs** in **Laravel Clockwork** and sped them up with **eager loading, column selection and Redis**." },
      { label: "Background Jobs", text: "Processed vendor emails with **Laravel Queues**, retries and backoff, and monitored failures in **Laravel Horizon**." },
    ],
  },
  {
    name: "GW Electric", kind: "Multi-Tenant Operations Platform", url: "https://gwportal.gweusa.com/", linkText: "gwportal.gweusa.com", note: "client login",
    tech: ["PHP", "Laravel", "Node.js", "NestJS", "React.js", "TypeScript", "PostgreSQL", "Redis", "AWS", "AWS Bedrock", "OCR", "Sage API", "Miter API"],
    points: [
      { label: "AI Document Scanning", text: "Built PDF scanning with **AWS Bedrock and OCR** that detects values and fills in form inputs automatically." },
      { label: "Performance Tuning", text: "Cut load time for thousands of job tasks from ==about 4 seconds to milliseconds== with **Redis caching**, event-driven invalidation and database indexes." },
      { label: "Multi-Tenant SaaS", text: "Delivered bids, jobs, purchase order and stock modules with **tenant isolation** and **role-based workflows**." },
      { label: "Sage and Miter Integration", text: "Combined job data and time records through **REST APIs** to deliver Budget vs. Actual reports." },
      { label: "AWS Infrastructure", text: "Used **CloudWatch** for live server logs, **S3** for media storage and **RDS** for the production database." },
    ],
  },
  {
    name: "Profitzon", kind: "Amazon Marketplace Automation", url: "https://profitzon.com", linkText: "profitzon.com",
    tech: ["PHP", "Laravel", "Python", "Selenium", "MySQL", "Redis", "Amazon SP-API", "Facebook Graph API", "Google Analytics API"],
    points: [
      { label: "High-Volume Pipeline", text: "Processed ==millions of products daily== with **Laravel Queues** and **Amazon SP-API** for pricing, fees and orders." },
      { label: "Marketing and Revenue", text: "Ran ASIN-based ad campaigns with the **Facebook API** and tracked revenue with the **Google Analytics API**." },
      { label: "Python Automation", text: "Built **Python and Selenium** web scraping scripts that collect product and ASIN data, and fed the results into **Laravel** for product research." },
      { label: "Scheduling and Monitoring", text: "Ran scheduled jobs that never overlap, with live **Telegram** logs for monitoring." },
    ],
  },
];

export const featuredProjects: Project[] = [
  {
    name: "ResolveDesk", kind: "AI Support Desk with RAG", url: "https://resolvedesk-taupe.vercel.app", linkText: "resolvedesk-taupe.vercel.app",
    repo: "https://github.com/bhargav-d-kacha/laravel-rag-support-desk",
    tech: ["PHP", "Laravel 13", "RAG", "Laravel AI SDK", "Laravel MCP", "Laravel Boost", "Vue.js 3", "TypeScript", "PostgreSQL", "Google Gemini", "Docker"],
    points: [
      { label: "RAG with Sources", text: "Uses **Retrieval-Augmented Generation (RAG)** to draft replies from company documents, **discards drafts without a valid source**, and requires human approval." },
      { label: "Measured Quality", text: "**Vector search** found the correct passage for ==35 of 36 answerable test questions==; **automated tests** run in CI on every push." },
      { label: "MCP Server", text: "Lets AI assistants **search documents and save drafts through MCP**, but never approve them. Built with AI-assisted development." },
    ],
  },
  {
    name: "SpendWise AI", kind: "AI Expense Tracker", url: "https://ai-expense-tracker-laravel.vercel.app", linkText: "ai-expense-tracker-laravel.vercel.app",
    repo: "https://github.com/bhargav-d-kacha/ai-expense-tracker-laravel",
    tech: ["PHP", "Laravel 13", "Laravel AI SDK", "Laravel MCP", "Vue.js 3", "TypeScript", "Inertia.js", "PostgreSQL", "Tailwind CSS", "Docker"],
    points: [
      { label: "AI Chat and Bill Scan", text: "Turns a chat message or bill photo into an expense draft that ==saves only after approval==, and flags bills that do not add up." },
      { label: "Reliable Totals", text: "**Laravel calculates every total** and rejects amounts the AI invents; **row locking** stops double saves." },
    ],
  },
];

// Shown on the site only. The resume PDF leaves these out to stay on one page.
export const moreProjects: Project[] = [
  {
    name: "E-commerce Platform", kind: "Online Store and Admin Panel",
    tech: ["PHP", "Laravel 9", "Vue.js 3", "Pinia", "MySQL", "Stripe", "Redis"],
    points: [
      { label: "Shopping Experience", text: "Built catalog, cart, checkout and order processing with reusable **Composition API** components, including product variants, coupons, wishlist and reviews." },
      { label: "Payments and Stock", text: "Integrated **Stripe payments with webhooks** and managed stock during checkout." },
      { label: "Search Performance", text: "Used **Redis caching** and optimized queries for search and filters across ==large product catalogs==." },
      { label: "Store Operations", text: "Queued order emails and invoices, and built a **role-based admin panel** with sales reports." },
    ],
  },
  {
    name: "Task Management System", kind: "Real-Time Kanban Boards",
    tech: ["PHP", "Laravel 11", "Next.js", "TypeScript", "Redux", "Laravel Reverb", "WebSockets", "Redis"],
    points: [
      { label: "Team Boards", text: "Built Kanban task boards inspired by **Trello and Asana**, so teams can organize work together." },
      { label: "Live Updates", text: "Delivered ==real-time board updates== with **Laravel Reverb, WebSockets** and Redis-backed queues." },
      { label: "Data Structure", text: "Structured data as **Workspace, Board, List and Card** levels, and managed the relationships and data flow between them." },
    ],
  },
];

export const jobs: Job[] = [
  {
    title: "Senior Software Developer (Team Lead)", company: "eSparkBiz Technologies", place: "Ahmedabad", start: "2025-02", end: "", dates: "Feb 2025 – Present",
    points: [
      { label: "Team Leadership", text: "Lead a **3-member team** on the GW platform, covering architecture, estimation, code reviews and mentoring." },
      { label: "Platform Modernization", text: "Led the move to **React.js and NestJS** with AI-assisted development, and from **MySQL to PostgreSQL**." },
      { label: "Cloud Delivery", text: "Design **REST APIs** and database schemas, and manage **AWS deployments, CI/CD** and queue workers." },
    ],
  },
  {
    title: "Senior Software Developer", company: "KudosIntech Software", place: "Ahmedabad", start: "2023-05", end: "2025-01", dates: "May 2023 – Jan 2025",
    points: [
      { label: "Full-Stack Delivery", text: "Built **Laravel and Next.js** platforms for event ticketing and project management in a **3-member Scrum team**." },
      { label: "API Performance", text: "Improved response times by fixing **N+1 queries**, adding **indexes** and selecting only the required columns." },
      { label: "Code Quality", text: "Supported junior developers, took part in code reviews and kept data consistent with **atomic transactions**." },
    ],
  },
  {
    title: "Laravel Developer", company: "Cypherox Technologies", place: "Rajkot", start: "2021-06", end: "2023-04", dates: "Jun 2021 – Apr 2023",
    points: [
      { label: "E-commerce Delivery", text: "Independently built web and e-commerce applications with **Laravel, Vue.js 3 and Symfony**." },
      { label: "APIs and Database", text: "Built custom modules, **REST APIs** and integrations, and fixed slow queries found in **Laravel Clockwork**." },
    ],
  },
  {
    title: "Software Developer", company: "HashCrypt Technologies", place: "Rajkot", start: "2019-04", end: "2021-05", dates: "Apr 2019 – May 2021",
    points: [
      { label: "Client Applications", text: "Independently built web applications with **Core PHP, Laravel and CodeIgniter**." },
      { label: "Maintenance", text: "Optimized **SQL queries**, fixed bugs and maintained a legacy **CodeIgniter** application for about six months." },
    ],
  },
];

export const education = {
  degree: "Bachelor of Engineering (B.E.), Information Technology",
  school: "LE College, Morbi",
  score: "CGPA: 7.3",
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: person.name,
    jobTitle: person.title,
    description: summary.replace(/\*\*|==/g, ""),
    email: `mailto:${person.email}`,
    telephone: person.phone.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
    sameAs: [person.linkedin, person.github],
    worksFor: { "@type": "Organization", name: jobs[0].company },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    knowsAbout: skills.flatMap(([, items]) => items),
  },
};
