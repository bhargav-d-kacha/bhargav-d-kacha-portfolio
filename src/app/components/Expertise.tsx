import { Check } from "lucide-react";
import { expertise } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="expertise-heading"
            eyebrow="Capabilities"
            title="Engineering Expertise"
            description="The areas where I contribute most across the lifecycle of a web application, from design and build to deployment and long-term maintenance."
          />
        </div>

        <Reveal>
          <ul className="grid overflow-hidden rounded-xl border border-border sm:grid-cols-2">
            {expertise.map((item) => (
              <li
                key={item.title}
                className="flex gap-3 border-b border-border bg-background p-5 transition-colors hover:bg-surface sm:odd:border-r"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Check className="size-3" aria-hidden="true" strokeWidth={3} />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold leading-snug">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
