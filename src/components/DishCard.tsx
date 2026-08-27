import type { SignatureDish } from "../data/dishes";

export function DishCard({ dish }: { dish: SignatureDish }) {
  return (
    <article className="group relative flex flex-col overflow-hidden border border-ivory/10 bg-charcoal-900/40 transition-colors duration-500 hover:border-copper-500/40">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/10 to-transparent" />
        <span className="absolute left-4 top-4 border border-ivory/25 bg-charcoal-950/60 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ivory-dim backdrop-blur-sm">
          {dish.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-snug text-ivory sm:text-[1.35rem]">
            {dish.name}
          </h3>
          <span className="whitespace-nowrap pt-1 font-display text-lg text-copper-300">
            {dish.price}
          </span>
        </div>
        <p className="max-h-24 overflow-hidden text-sm leading-relaxed text-ivory-dim opacity-100 transition-all duration-500 ease-out lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100">
          {dish.description}
        </p>
      </div>
    </article>
  );
}
