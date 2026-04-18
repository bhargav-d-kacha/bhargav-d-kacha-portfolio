import { motion } from "motion/react";
import { Code2, Database, GitBranch, Layout, Server, Wrench, Zap } from "lucide-react";

const skillCategories = [
  {
    title: "Backend",
    icon: Server,
    skills: ["PHP", "Laravel", "CodeIgniter", "Symfony", "Node.js"],
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.4)",
    gradient: "from-blue-600 to-cyan-500",
    level: 95,
  },
  {
    title: "Frontend",
    icon: Layout,
    skills: ["Next.js", "Vue 3", "React", "HTML5", "CSS3", "Tailwind"],
    color: "#a855f7",
    glow: "rgba(168,85,247,0.4)",
    gradient: "from-purple-600 to-pink-500",
    level: 90,
  },
  {
    title: "State Management",
    icon: Code2,
    skills: ["Composition API", "Pinia", "jQuery", "Ajax"],
    color: "#f97316",
    glow: "rgba(249,115,22,0.4)",
    gradient: "from-orange-500 to-red-500",
    level: 85,
  },
  {
    title: "Database & APIs",
    icon: Database,
    skills: ["MySQL", "REST APIs", "Facebook API", "Google Analytics API"],
    color: "#10b981",
    glow: "rgba(16,185,129,0.4)",
    gradient: "from-emerald-500 to-teal-500",
    level: 88,
  },
  {
    title: "Version Control",
    icon: GitBranch,
    skills: ["Git", "GitLab", "Bitbucket"],
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.4)",
    gradient: "from-yellow-500 to-amber-500",
    level: 92,
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    skills: ["Docker", "VS Code", "Sublime", "Trello", "Jira", "Notion"],
    color: "#6366f1",
    glow: "rgba(99,102,241,0.4)",
    gradient: "from-indigo-500 to-violet-500",
    level: 80,
  },
];

const topTechs = ["Laravel", "Next.js", "Vue.js", "PHP", "MySQL", "Docker", "TypeScript", "React"];

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative overflow-hidden" style={{ background: "#07070f" }}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm mb-6">
            <Zap className="w-4 h-4" />
            Technical Expertise
          </div>
          <h2
            className="text-5xl md:text-6xl font-black text-white mb-4"
          >
            Skills &{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)" }}
            >
              Expertise
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            A curated stack of technologies I've mastered over 7+ years of professional development
          </p>
        </motion.div>

        {/* Top tech marquee row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {topTechs.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-5 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-200 text-sm cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group rounded-2xl p-6 border border-white/5 overflow-hidden cursor-default"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ boxShadow: `inset 0 0 40px ${category.glow}` }}
              />

              {/* Gradient border top */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${category.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-5 shadow-lg`}
                style={{ boxShadow: `0 8px 24px ${category.glow}` }}
              >
                <category.icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-bold text-lg">{category.title}</h3>
                <span className="text-xs font-bold" style={{ color: category.color }}>
                  {category.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full bg-white/10 rounded-full mb-5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${category.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                />
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg text-sm border"
                    style={{
                      borderColor: `${category.color}30`,
                      backgroundColor: `${category.color}10`,
                      color: `${category.color}cc`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
