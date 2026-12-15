import { Building2, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const domains = [
  "E-commerce platforms",
  "Event ticketing systems",
  "Marketplace automation",
  "Fleet management",
  "Project management solutions",
];

const focus = [
  "Backend architecture",
  "RESTful API development",
  "Database design",
  "Third-party integrations",
  "Asynchronous processing",
  "Performance optimization",
  "Cloud deployments",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="about-heading" eyebrow="Introduction" title="About Me" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal className="flex flex-col gap-5 text-base leading-relaxed text-foreground md:text-lg">
            <p>
              {
                "I'm a software developer based in Ahmedabad, Gujarat, with over 7 years of professional experience in web application development."
              }
            </p>
            <p>
              I specialize in <strong className="font-semibold text-navy">PHP and Laravel</strong>, with experience in
              CodeIgniter, Symfony, React, Next.js, NestJS, and Vue 3.
            </p>
            <p>
              {
                "Throughout my career, I've worked on different types of applications, including e-commerce platforms, event ticketing systems, marketplace automation, fleet management, and project management solutions."
              }
            </p>
            <p>
              My work involves backend architecture, RESTful API development, database design, third-party
              integrations, asynchronous processing, performance optimization, and cloud deployments.
            </p>
            <p>
              I believe in writing clean, maintainable code and building solutions that are practical, scalable, and
              easy to maintain.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <dl className="flex flex-col gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-muted-foreground">Currently</dt>
                    <dd className="font-medium text-navy">Senior Software Developer, {profile.company}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-muted-foreground">Location</dt>
                    <dd className="font-medium text-navy">{profile.location}</dd>
                  </div>
                </div>
              </dl>
              <div className="mt-5 flex gap-2 border-t border-border pt-5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-navy transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Linkedin className="size-4" aria-hidden="true" />
                  LinkedIn
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-navy transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Github className="size-4" aria-hidden="true" />
                  GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Key expertise</h3>
              <ul className="flex flex-wrap gap-2">
                {focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Application domains</h3>
              <ul className="flex flex-wrap gap-2">
                {domains.map((item) => (
                  <li key={item} className="rounded-md bg-accent px-3 py-1.5 text-sm text-accent-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
