import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "../components/Button";
import { useReservation } from "../hooks/useReservation";
import { IMG, img } from "../data/images";

export function Hero() {
  const { open } = useReservation();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.28]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  function scrollToMenu() {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-charcoal-950"
    >
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <img
          src={img(IMG.heroFire, 2200, 85)}
          alt="Skewers grilling over live charcoal fire in the EMBER kitchen"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/55 to-charcoal-950/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/70 via-transparent to-charcoal-950/40" />
      <div className="grain absolute inset-0" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-ember relative z-10 flex w-full flex-col gap-7 pb-24 pt-40 sm:pb-28 lg:pb-32"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow"
        >
          Modern Indian Kitchen
        </motion.span>

        <h1 className="max-w-4xl text-balance font-display text-5xl font-normal leading-[1.04] text-ivory sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {["Ancient flavours.", "Reimagined for now."].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl text-balance text-base leading-relaxed text-ivory-dim sm:text-lg"
        >
          A contemporary Indian dining experience rooted in tradition, fire, and the ingredients
          that tell our story.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 flex flex-wrap items-center gap-4"
        >
          <Button variant="primary" onClick={open}>
            Reserve a Table
          </Button>
          <Button variant="secondary" onClick={scrollToMenu}>
            Explore the Menu
          </Button>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => document.querySelector("#story")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory-faint transition-colors hover:text-copper-300 sm:flex"
        aria-label="Scroll to next section"
      >
        <span className="eyebrow !text-[0.62rem] !tracking-[0.32em] text-inherit">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </motion.button>
    </section>
  );
}
