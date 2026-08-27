import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { MenuItemRow } from "../components/MenuItemRow";
import { MENU_CATEGORIES } from "../data/menu";

export function MenuSection() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const activeCategory = MENU_CATEGORIES.find((c) => c.id === activeId) ?? MENU_CATEGORIES[0];

  return (
    <section id="menu" className="bg-charcoal-950 py-24 sm:py-32">
      <div className="container-ember flex flex-col gap-12">
        <SectionHeading
          eyebrow="The Menu"
          title="A menu built on fire and season."
          description="Explore our full menu by category. Every dish is prepared to order, with vegetarian and spice levels marked throughout."
        />

        <Reveal>
          <div
            className="flex flex-wrap gap-2 border-b border-ivory/10 pb-6 sm:gap-3"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="menu-tabpanel"
                  onClick={() => setActiveId(cat.id)}
                  className={`border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-300 sm:text-sm ${
                    isActive
                      ? "border-copper-400 bg-copper-500 text-charcoal-950"
                      : "border-ivory/20 text-ivory-dim hover:border-ivory/40 hover:text-ivory"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto grid max-w-4xl grid-cols-1"
              id="menu-tabpanel"
              role="tabpanel"
              aria-labelledby={`tab-${activeCategory.id}`}
            >
              {activeCategory.items.map((item) => (
                <MenuItemRow key={item.name} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
