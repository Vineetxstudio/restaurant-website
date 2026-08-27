import { Reveal } from "../components/Reveal";
import { IMG, img } from "../data/images";

export function Chef() {
  return (
    <section id="chef" className="relative overflow-hidden bg-charcoal-950 py-24 sm:py-32">
      <div className="container-ember grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative lg:col-span-5" y={32}>
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <img
              src={img(IMG.chefPortrait, 1200)}
              alt="Chef Arjun Mehra at the pass in the EMBER kitchen"
              className="h-full w-full object-cover grayscale-[15%]"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-ivory/10" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden aspect-[4/3] w-40 overflow-hidden border-4 border-charcoal-950 sm:block lg:w-48">
            <img
              src={img(IMG.dishLambChops, 700)}
              alt="A finished plate from Chef Arjun Mehra's kitchen"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center gap-8 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <span className="eyebrow">The Chef</span>
          </Reveal>
          <Reveal delay={0.08}>
            <blockquote className="text-balance font-display text-3xl font-normal italic leading-[1.2] text-ivory sm:text-4xl lg:text-[2.75rem]">
              "Cooking is memory. Every dish begins with something familiar, then takes a
              different road."
            </blockquote>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex flex-col gap-4 text-base leading-relaxed text-ivory-dim sm:text-lg">
              <p>
                Chef Arjun Mehra grew up between two kitchens — his grandmother's in Amritsar,
                thick with charcoal smoke and the smell of slow-cooked dal, and the fine-dining
                rooms of Europe where he trained for a decade before coming home.
              </p>
              <p>
                At EMBER, he treats the tandoor as an instrument rather than a shortcut, builds
                masalas in stages instead of shortcuts, and insists that nothing leaves the pass
                that he wouldn't serve his own family.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="font-display text-lg text-copper-300">— Chef Arjun Mehra, Founder &amp; Executive Chef</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
