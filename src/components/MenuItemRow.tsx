import type { MenuItem } from "../data/menu";

const TAG_STYLES: Record<string, string> = {
  VEG: "border-emerald-400/40 text-emerald-300",
  SPICY: "border-copper-400/50 text-copper-300",
  "CHEF'S PICK": "border-gold-400/50 text-gold-400",
};

export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-ivory/10 py-6 first:pt-0 last:border-b-0">
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h4 className="font-display text-lg text-ivory sm:text-xl">{item.name}</h4>
          {item.tags?.map((tag) => (
            <span
              key={tag}
              className={`border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ${TAG_STYLES[tag]}`}
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-ivory-dim">{item.description}</p>
      </div>
      <span className="whitespace-nowrap pt-1 font-display text-lg text-copper-300 sm:text-xl">
        {item.price}
      </span>
    </div>
  );
}
