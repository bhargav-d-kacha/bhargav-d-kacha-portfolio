import { CalendarDays, MapPin } from "lucide-react";
import { experience } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-y border-border bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Career"
          title="Professional Experience"
          description="Over 7 years across product companies and service teams, from feature development to platform architecture and team leadership."
        />

        <ol className="relative mt-14 flex flex-col gap-6">
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[calc(15rem+7px)]"
          />
          {experience.map((job) => (
            <Reveal
              as="li"
              key={`${job.company}-${job.start}`}
              className="relative grid gap-4 pl-8 md:grid-cols-[15rem_1fr] md:gap-0 md:pl-0"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-7 size-[15px] rounded-full border-[3px] md:left-60 ${
                  job.current ? "border-primary bg-background" : "border-input bg-background"
                }`}
              />
              <div className="flex flex-col gap-1.5 text-sm text-muted-foreground md:pr-10 md:pt-6 md:text-right">
                <p className="flex items-center gap-2 font-semibold text-navy md:justify-end">
                  <CalendarDays className="size-4 text-primary md:hidden" aria-hidden="true" />
                  <time>{job.start}</time> – <time>{job.end}</time>
                </p>
                <p className="flex items-center gap-2 md:justify-end">
                  <MapPin className="size-4 md:hidden" aria-hidden="true" />
                  {job.location}
                </p>
              </div>

              <article className="rounded-xl border border-border bg-background p-6 shadow-soft md:ml-10 md:p-7">
                <header className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-bold">{job.title}</h3>
                    {job.current ? (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                        Current role
                      </span>
                    ) : null}
                  </div>
                  <p className="text-base font-medium text-primary">{job.company}</p>
                </header>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
