import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { DishCard } from "../components/DishCard";
import { SIGNATURE_DISHES } from "../data/dishes";

export function SignatureDishes() {
  function scrollToMenu() {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="bg-charcoal-900/50 py-24 sm:py-32">
      <div className="container-ember flex flex-col gap-14">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Signature Dishes"
            title="From the kitchen"
            description="Six dishes that define how we cook — built on fire, patience, and a willingness to bend tradition just far enough."
          />
          <Reveal delay={0.1}>
            <Button variant="secondary" onClick={scrollToMenu} className="shrink-0">
              View Full Menu
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish, i) => (
            <Reveal key={dish.name} delay={(i % 3) * 0.08}>
              <DishCard dish={dish} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
