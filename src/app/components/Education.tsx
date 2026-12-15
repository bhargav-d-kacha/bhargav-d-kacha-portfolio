import { GraduationCap } from "lucide-react";
import { education } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-16 border-y border-border bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="education-heading" eyebrow="Academics" title="Education" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {education.map((item, i) => (
            <Reveal as="li" key={item.degree} delay={i * 0.06} className="flex">
              <article className="flex w-full flex-col gap-4 rounded-xl border border-border bg-background p-6">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                  <GraduationCap className="size-[18px]" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-bold leading-snug">{item.degree}</h3>
                  <p className="text-[15px] text-foreground">{item.institution}</p>
                </div>
                <p className="mt-auto border-t border-border pt-4 text-sm font-semibold text-primary">{item.result}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
