import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen, Star } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "L.E College Morbi",
    year: "2015 – 2019",
    grade: "7.3 CGPA",
    icon: GraduationCap,
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
    gradient: "from-violet-600 to-purple-600",
    description: "Studied core computer science fundamentals, data structures, algorithms, and software engineering practices.",
  },
  {
    degree: "Higher Secondary Certificate (H.S.C)",
    institution: "Shree S.V Virani High School (GSHEB)",
    year: "2013 – 2015",
    grade: "65%",
    icon: Award,
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.3)",
    gradient: "from-blue-500 to-cyan-500",
    description: "Completed science stream with a focus on mathematics and physics, building strong analytical foundations.",
  },
  {
    degree: "Secondary School Certificate (S.S.C)",
    institution: "Om Vidhyalay (GSHEB)",
    year: "2011 – 2013",
    grade: "78%",
    icon: BookOpen,
    color: "#10b981",
    glow: "rgba(16,185,129,0.3)",
    gradient: "from-emerald-500 to-teal-500",
    description: "Achieved strong academic results, demonstrating a disciplined approach to learning from early education.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-28 px-6 relative overflow-hidden" style={{ background: "#0a0a18" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm mb-6">
            <GraduationCap className="w-4 h-4" />
            Academic Background
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            My{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)" }}
            >
              Education
            </span>
          </h2>
          <p className="text-gray-500 text-lg">The academic foundation behind my engineering career</p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative rounded-2xl p-7 border border-white/5 overflow-hidden group cursor-default"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              {/* Gradient top border */}
              <div
                className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${edu.gradient} opacity-70 group-hover:opacity-100 transition-opacity`}
              />

              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ boxShadow: `inset 0 0 50px ${edu.glow}` }}
              />

              {/* Year badge */}
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-5 border"
                style={{
                  borderColor: `${edu.color}40`,
                  backgroundColor: `${edu.color}15`,
                  color: edu.color,
                }}
              >
                <Star className="w-3 h-3" />
                {edu.year}
              </div>

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center mb-5`}
                style={{ boxShadow: `0 8px 24px ${edu.glow}` }}
              >
                <edu.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-white font-bold text-lg mb-2 leading-snug">{edu.degree}</h3>
              <p className="text-gray-500 text-sm mb-4">{edu.institution}</p>
              <p className="text-gray-600 text-xs leading-relaxed mb-5">{edu.description}</p>

              {/* Grade */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border"
                style={{
                  borderColor: `${edu.color}30`,
                  backgroundColor: `${edu.color}10`,
                }}
              >
                <Award className="w-4 h-4" style={{ color: edu.color }} />
                <span className="font-black" style={{ color: edu.color }}>
                  {edu.grade}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
