import { Bot, Cloud, Database, LayoutTemplate, Plug, Server, Workflow, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<string, LucideIcon> = {
  backend: Server,
  frontend: LayoutTemplate,
  database: Database,
  cloud: Cloud,
  apis: Plug,
  devops: Wrench,
  engineering: Workflow,
  ai: Bot,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Toolkit"
          title="Technical Skills"
          description="Technologies and practices I use in production work, grouped by area."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.id] ?? Server;
            return (
              <Reveal
                as="article"
                key={group.id}
                delay={(i % 2) * 0.06}
                className="flex flex-col gap-4 rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
