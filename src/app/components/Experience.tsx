import { motion } from "motion/react";
import { Briefcase, Calendar, ChevronRight, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Esparkbiz Pvt Ltd",
    role: "Sr. Software Developer",
    period: "May 2025 – Present",
    duration: "Current",
    location: "Ahmedabad, India",
    description:
      "Joined Esparkbiz to work on cutting-edge web solutions, contributing to enterprise-level projects leveraging modern technologies.",
    technologies: ["Laravel", "Next.js", "React", "TypeScript", "MySQL"],
    current: true,
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.3)",
    gradient: "from-cyan-500 to-blue-500",
    icon: "E",
  },
  {
    company: "Kudosintech Software Pvt Ltd",
    role: "Sr. Software Developer",
    period: "May 2023 – May 2025",
    duration: "2 Years",
    location: "Ahmedabad, India",
    description:
      "Worked on Laravel & Next.js technologies, developing enterprise-level applications, leading development initiatives, and architecting scalable backend systems.",
    technologies: ["Laravel", "Next.js", "TypeScript", "Vue.js", "REST APIs"],
    current: false,
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
    gradient: "from-violet-500 to-purple-600",
    icon: "K",
  },
  {
    company: "Cypherox Technologies",
    role: "Laravel Developer",
    period: "June 2021 – May 2023",
    duration: "2 Years",
    location: "Ahmedabad, India",
    description:
      "Worked on Laravel + Vue.js stack and contributed to Symphony projects, building scalable web applications and RESTful APIs for diverse client requirements.",
    technologies: ["Laravel", "Vue.js", "Symfony", "MySQL", "Git"],
    current: false,
    color: "#f97316",
    glow: "rgba(249,115,22,0.3)",
    gradient: "from-orange-500 to-red-500",
    icon: "C",
  },
  {
    company: "Hashcrypt Technologies",
    role: "Software Developer",
    period: "April 2019 – June 2021",
    duration: "2.2 Years",
    location: "Ahmedabad, India",
    description:
      "Started career working with core PHP, Laravel, and CodeIgniter. Gained strong foundational experience in backend web development and database management.",
    technologies: ["PHP", "Laravel", "CodeIgniter", "MySQL", "jQuery"],
    current: false,
    color: "#10b981",
    glow: "rgba(16,185,129,0.3)",
    gradient: "from-emerald-500 to-teal-500",
    icon: "H",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-28 px-6 relative overflow-hidden" style={{ background: "#0a0a18" }}>
      {/* Background lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm mb-6">
            <Briefcase className="w-4 h-4" />
            Career Journey
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Work{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)" }}
            >
              Experience
            </span>
          </h2>
          <p className="text-gray-500 text-lg">7+ years of building impactful web solutions</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/0 via-violet-500/40 to-violet-500/0 -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.7 }}
                className={`relative flex gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start`}
              >
                {/* Timeline dot (center on md+) */}
                <div className="absolute left-8 md:left-1/2 top-8 -translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.2, type: "spring" }}
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${exp.gradient} flex items-center justify-center shadow-xl font-black text-white text-sm ring-4 ring-[#0a0a18]`}
                    style={{ boxShadow: `0 0 20px ${exp.glow}` }}
                  >
                    {exp.icon}
                  </motion.div>
                </div>

                {/* Spacer for center alignment */}
                <div className="hidden md:block w-1/2" />

                {/* Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "" : "md:mr-0"}`}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="relative rounded-2xl p-6 border border-white/5 overflow-hidden group"
                    style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}
                  >
                    {/* Top gradient border */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${exp.gradient} opacity-70 group-hover:opacity-100 transition-opacity`}
                    />

                    {/* Glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                      style={{ boxShadow: `inset 0 0 40px ${exp.glow}` }}
                    />

                    {/* Header row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        {exp.current && (
                          <div className="flex items-center gap-1.5 mb-2">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-green-400 text-xs font-bold uppercase tracking-wider">
                              Currently Working Here
                            </span>
                          </div>
                        )}
                        <h3 className="text-white font-black text-xl mb-1">{exp.role}</h3>
                        <div
                          className="font-semibold text-base"
                          style={{ color: exp.color }}
                        >
                          {exp.company}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold border"
                          style={{
                            borderColor: `${exp.color}40`,
                            backgroundColor: `${exp.color}15`,
                            color: exp.color,
                          }}
                        >
                          {exp.duration}
                        </span>
                      </div>
                    </div>

                    {/* Period & location */}
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed mb-5">{exp.description}</p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs border"
                          style={{
                            borderColor: `${exp.color}30`,
                            backgroundColor: `${exp.color}10`,
                            color: `${exp.color}cc`,
                          }}
                        >
                          <ChevronRight className="w-3 h-3" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
