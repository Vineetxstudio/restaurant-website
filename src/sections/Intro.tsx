import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { IMG, img } from "../data/images";

const STATS = [
  { value: "12+", label: "Years of culinary craft" },
  { value: "38", label: "Signature recipes" },
  { value: "1", label: "Unforgettable table" },
];

export function Intro() {
  return (
    <section id="story" className="relative overflow-hidden bg-charcoal-950 py-24 sm:py-32">
      <div className="container-ember grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6 lg:col-start-1" y={32}>
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-ivory/10 sm:aspect-[5/6]">
            <img
              src={img(IMG.introInterior, 1400)}
              alt="EMBER's main dining room, set for service in natural light"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" />
          </div>
        </Reveal>

        <div className="flex flex-col gap-10 lg:col-span-5 lg:col-start-8">
          <SectionHeading
            eyebrow="Our Story"
            title="Where tradition meets the flame."
            description={
              <>
                EMBER began with a simple idea: that the oldest techniques in the Indian
                kitchen — the tandoor, the dum, the slow build of a masala — still have
                something urgent to say. We cook the way our grandmothers did, over real
                fire and real time, then plate it the way this city eats today.
                <br />
                <br />
                Every dish on our table starts as memory and ends as something new — a
                recipe carried across generations, then given room to become itself again.
              </>
            }
          />

          <Reveal delay={0.2}>
            <dl className="grid grid-cols-3 gap-6 border-t border-ivory/10 pt-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl text-copper-300 sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dd className="text-xs uppercase tracking-[0.1em] text-ivory-faint sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
