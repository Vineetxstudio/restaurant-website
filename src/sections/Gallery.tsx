import { useState } from "react";
import { Expand } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Lightbox } from "../components/Lightbox";
import { GALLERY_IMAGES } from "../data/gallery";

const SPAN_CLASSES: Record<string, string> = {
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  square: "",
};

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-charcoal-900/50 py-24 sm:py-32">
      <div className="container-ember flex flex-col gap-14">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside EMBER"
          description="A look at the food, the fire, and the room — a glimpse of what's waiting when you sit down with us."
        />

        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {GALLERY_IMAGES.map((image, i) => (
            <Reveal
              key={image.src + i}
              delay={(i % 4) * 0.06}
              className={`group relative overflow-hidden ${SPAN_CLASSES[image.span]}`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className="relative h-full w-full"
                aria-label={`Open image: ${image.alt}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal-950/0 transition-colors duration-300 group-hover:bg-charcoal-950/40">
                  <Expand className="h-6 w-6 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        images={GALLERY_IMAGES}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
