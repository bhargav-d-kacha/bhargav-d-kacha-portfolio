import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-y border-border bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected work"
          title="Featured Projects"
          description="Production applications I have built, maintained, or migrated. Most are client or internal systems without public links."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.name} delay={(i % 3) * 0.06} className="flex">
              <article className="group flex w-full flex-col gap-4 rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift">
                <header className="flex flex-col gap-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-primary">
                    {project.name}
                  </h3>
                </header>
                <p className="text-[15px] leading-relaxed text-foreground">{project.summary}</p>
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">My contribution</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{project.contribution}</p>
                </div>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label={`${project.name} technologies`}>
                  {project.tech.map((t) => (
                    <li key={t} className="rounded bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start border-t border-border pt-4 text-sm font-semibold text-primary"
                  >
                    <span className="link-underline">Visit {project.name} website</span>
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
