import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { EXPERIENCE_PILLARS } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="bg-charcoal-900/50 py-24 sm:py-32">
      <div className="container-ember flex flex-col gap-16">
        <SectionHeading
          eyebrow="The Experience"
          title="Four ideas, one table."
          description="Everything at EMBER is built around these principles — from the first spark in the tandoor to the last course on your table."
          align="center"
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.1} className="h-full">
              <div className="group relative flex h-full min-h-[24rem] flex-col justify-end overflow-hidden bg-charcoal-950 p-7">
                <img
                  src={pillar.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/10" />
                <div className="relative flex flex-col gap-2">
                  <span className="font-display text-3xl text-ivory sm:text-4xl">
                    {pillar.title}
                  </span>
                  <p className="text-sm leading-relaxed text-ivory-dim sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
