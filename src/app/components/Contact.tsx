import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare, Sparkles } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: "bhargav.d.kacha@gmail.com",
      href: "mailto:bhargav.d.kacha@gmail.com",
      color: "#a855f7",
      glow: "rgba(168,85,247,0.2)",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9512172028",
      href: "tel:9512172028",
      color: "#3b82f6",
      glow: "rgba(59,130,246,0.2)",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Ahmedabad, Gujarat, India",
      href: null,
      color: "#10b981",
      glow: "rgba(16,185,129,0.2)",
    },
  ];

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden" style={{ background: "#07070f" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      {/* Background radial */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)" }}
      />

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
            <MessageSquare className="w-4 h-4" />
            Let's Connect
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Get In{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)" }}
            >
              Touch
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Open to freelance projects, full-time roles, and exciting collaborations. Let's build something great together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-5"
          >
            <div
              className="rounded-2xl p-6 mb-8 border border-white/5"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">Available for opportunities</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                I'm currently open to new opportunities — full-time, freelance, or contract. Feel free to reach out!
              </p>
            </div>

            {contactItems.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 4 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="flex items-center gap-4 group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        backgroundColor: `${item.color}15`,
                        boxShadow: `0 0 0 1px ${item.color}30`,
                      }}
                    >
                      <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-0.5 uppercase tracking-wider">{item.label}</div>
                      <div className="text-gray-300 group-hover:text-white transition-colors text-sm">{item.value}</div>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: `${item.color}15`,
                        boxShadow: `0 0 0 1px ${item.color}30`,
                      }}
                    >
                      <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-0.5 uppercase tracking-wider">{item.label}</div>
                      <div className="text-gray-300 text-sm">{item.value}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Social links */}
            <div className="pt-6 border-t border-white/5">
              <p className="text-gray-600 text-xs uppercase tracking-widest mb-4">Find me on</p>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: "https://github.com/bhargavdkacha", label: "GitHub", color: "#e2e8f0" },
                  { icon: Linkedin, href: "https://linkedin.com/in/bhargavdkacha", label: "LinkedIn", color: "#0ea5e9" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all text-sm"
                  >
                    <social.icon className="w-4 h-4" />
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-8 border border-white/5 relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-60" />

              <h3 className="text-white font-bold text-2xl mb-2">Send a Message</h3>
              <p className="text-gray-500 text-sm mb-8">Fill out the form and I'll get back to you within 24 hours.</p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-green-400" />
                  </div>
                  <h4 className="text-white font-bold text-xl mb-2">Message Sent!</h4>
                  <p className="text-gray-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/60 focus:bg-white/8 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/60 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell me about your project..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/60 transition-all resize-none text-sm"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(124,58,237,0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl text-white font-bold flex items-center justify-center gap-2"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20 pt-8 border-t border-white/5"
        >
          <p className="text-gray-600 text-sm">
            © 2026 <span className="text-gray-400">Bhargav D Kacha</span>. Crafted with passion & precision.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
