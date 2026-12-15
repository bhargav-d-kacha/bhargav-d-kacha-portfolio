import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, Briefcase, Code2, Download, Layers, Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { CodeCard } from "./CodeCard";

const headline = "Building Scalable Web Applications & Reliable Backend Systems.";

const highlights = [
  { icon: Briefcase, label: "7+ Years of Experience" },
  { icon: BadgeCheck, label: "Senior Software Developer" },
  { icon: Code2, label: "Laravel & PHP Specialist" },
  { icon: Layers, label: "Full-Stack Development" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const words = headline.split(" ");

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-60"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-7">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-primary"
          >
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            {"Hello, I'm Bhargav Kacha"}
          </motion.p>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold leading-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            <span className="sr-only">Bhargav D. Kacha, Senior Laravel Developer. </span>
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                className="inline-block"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.05, ease }}
              >
                {word}
                {i < words.length - 1 ? "\u00A0" : ""}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
            className="flex max-w-xl flex-col gap-4 text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            <p>
              {
                "I'm a Senior Laravel Developer with 7+ years of experience building, maintaining, and improving web applications. My primary expertise is PHP and Laravel, with hands-on experience across modern frontend technologies, backend architecture, database optimization, APIs, and cloud infrastructure."
              }
            </p>
            <p>
              I enjoy solving complex engineering problems, writing maintainable code, and building software that works
              reliably in real-world environments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent-foreground hover:shadow-lift"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-5 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-soft"
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-navy transition-colors hover:text-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-6 sm:grid-cols-2"
            aria-label="Professional highlights"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium text-navy">
                <span className="flex size-8 items-center justify-center rounded-md bg-accent text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="flex flex-col gap-4"
        >
          <CodeCard />
          <p className="flex items-center gap-2 self-end text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" aria-hidden="true" />
            Based in {profile.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
