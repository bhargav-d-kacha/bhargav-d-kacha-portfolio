import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Layers, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Ontour Ticket",
    description:
      "Event ticket booking platform with organizer & vendor capabilities. Built with Laravel backend and Next.js frontend, featuring event creation, real-time booking, and payment processing.",
    technologies: ["Laravel", "Next.js", "Event Management", "Payment Integration"],
    status: "Current Project",
    featured: true,
    gradient: "from-violet-600 via-purple-600 to-pink-600",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.4)",
    category: "Full Stack",
  },
  {
    title: "PMS – Project Management System",
    description:
      "Trello & Asana hybrid built with Laravel 11 and Next.js, featuring real-time collaboration using Laravel Reverb WebSockets.",
    technologies: ["Laravel 11", "Next.js", "Laravel Reverb", "WebSockets"],
    gradient: "from-blue-600 to-cyan-500",
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.3)",
    category: "SaaS",
  },
  {
    title: "E-commerce Platform",
    description:
      "Full-featured e-commerce solution with product management, custom taxonomy, and complete checkout. Built using Laravel 9 and Vue 3 Composition API.",
    technologies: ["Laravel 9", "Vue 3", "Composition API", "Pinia"],
    gradient: "from-orange-500 to-red-500",
    color: "#f97316",
    glow: "rgba(249,115,22,0.3)",
    category: "E-commerce",
  },
  {
    title: "Profitzon Panel",
    description:
      "Amazon Marketplace integration with four panels: Forgall, Walle, Lead & Profitzon. Features ASIN fetching, price filtering, and order management.",
    technologies: ["Laravel", "Amazon MWS API", "Seller Partner API", "Python"],
    gradient: "from-green-500 to-emerald-500",
    color: "#10b981",
    glow: "rgba(16,185,129,0.3)",
    category: "Integration",
  },
  {
    title: "Dolphin Services",
    description:
      "Comprehensive vehicle management system with real-time booking, service scheduling, insurance management, and driver management built with CodeIgniter.",
    technologies: ["CodeIgniter", "Vehicle Management", "Real-time Booking"],
    gradient: "from-yellow-500 to-amber-500",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.3)",
    category: "Management",
  },
  {
    title: "Digital Marketing Platform",
    description:
      "Marketing automation integrated with Facebook API for campaign management, ad creation, and analytics tracking using Google Analytics API.",
    technologies: ["Laravel", "Facebook API", "Google Analytics API"],
    gradient: "from-indigo-500 to-violet-500",
    color: "#6366f1",
    glow: "rgba(99,102,241,0.3)",
    category: "Marketing",
  },
  {
    title: "TonieoFirst – KYC System",
    description:
      "KYC verification system built with Symfony framework, utilizing Sumsub API for customer identity verification and banking integration.",
    technologies: ["Symfony", "Sumsub API", "KYC", "Banking"],
    gradient: "from-rose-500 to-pink-500",
    color: "#f43f5e",
    glow: "rgba(244,63,94,0.3)",
    category: "Fintech",
  },
];

const categories = ["All", "Full Stack", "SaaS", "E-commerce", "Integration", "Management", "Marketing", "Fintech"];

export function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const featured = projects.find((p) => p.featured);
  const rest = filter === "All" ? projects.filter((p) => !p.featured) : filtered;
  const showFeatured = filter === "All";

  return (
    <section id="projects" className="py-28 px-6 relative overflow-hidden" style={{ background: "#07070f" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm mb-6">
            <Layers className="w-4 h-4" />
            Portfolio
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Featured{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)" }}
            >
              Projects
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            A selection of projects I've architected and delivered across various domains
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-14"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl text-sm border transition-all duration-300 ${
                filter === cat
                  ? "bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-500/30"
                  : "border-white/10 text-gray-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Project */}
        <AnimatePresence>
          {showFeatured && featured && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl overflow-hidden mb-8 group"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${featured.gradient}`} />

              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 30% 50%, ${featured.glow}, transparent 60%)` }}
              />

              <div className="p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      {featured.status}
                    </span>
                    <span
                      className="px-3 py-1 text-xs rounded-full border"
                      style={{
                        borderColor: `${featured.color}40`,
                        backgroundColor: `${featured.color}10`,
                        color: featured.color,
                      }}
                    >
                      {featured.category}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-4">{featured.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6">{featured.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {featured.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-sm border"
                        style={{
                          borderColor: `${featured.color}30`,
                          backgroundColor: `${featured.color}10`,
                          color: `${featured.color}cc`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative visual */}
                <div className="relative flex items-center justify-center h-48 md:h-64">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${featured.gradient} opacity-10 rounded-2xl`}
                  />
                  <div
                    className="w-32 h-32 rounded-full flex items-center justify-center text-6xl font-black text-white opacity-20"
                    style={{ background: `linear-gradient(135deg, ${featured.color}, transparent)` }}
                  >
                    {featured.title[0]}
                  </div>
                  <div
                    className="absolute inset-0 rounded-2xl opacity-20"
                    style={{
                      backgroundImage: `linear-gradient(${featured.color}30 1px, transparent 1px), linear-gradient(90deg, ${featured.color}30 1px, transparent 1px)`,
                      backgroundSize: "24px 24px",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {rest.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative rounded-2xl overflow-hidden group border border-white/5"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                {/* Top gradient */}
                <div className={`h-0.5 bg-gradient-to-r ${project.gradient}`} />

                {/* Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ boxShadow: `inset 0 0 40px ${project.glow}` }}
                />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-3 py-1 text-xs rounded-full border"
                      style={{
                        borderColor: `${project.color}40`,
                        backgroundColor: `${project.color}10`,
                        color: project.color,
                      }}
                    >
                      {project.category}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      style={{ backgroundColor: `${project.color}20` }}
                    >
                      <ExternalLink className="w-4 h-4" style={{ color: project.color }} />
                    </motion.div>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-3 group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                    style={{
                      backgroundImage: `linear-gradient(135deg, #fff, ${project.color})`,
                    }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs border"
                        style={{
                          borderColor: `${project.color}25`,
                          backgroundColor: `${project.color}08`,
                          color: `${project.color}99`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2.5 py-1 rounded-md text-xs text-gray-600 border border-white/5">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
