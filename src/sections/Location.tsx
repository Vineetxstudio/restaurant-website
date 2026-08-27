import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { useReservation } from "../hooks/useReservation";

export function Location() {
  const { open } = useReservation();

  return (
    <section id="contact" className="bg-charcoal-950 py-24 sm:py-32">
      <div className="container-ember grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading eyebrow="Visit Us" title="Find your table." />

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-7">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-copper-400" aria-hidden="true" />
                <div>
                  <p className="text-ivory">28 Indiranagar Main Road</p>
                  <p className="text-ivory-dim">Bengaluru, Karnataka</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-copper-400" aria-hidden="true" />
                <div className="flex flex-col gap-1.5 text-ivory-dim">
                  <div>
                    <p className="text-ivory">Monday – Thursday</p>
                    <p>12:00 PM – 11:00 PM</p>
                  </div>
                  <div>
                    <p className="text-ivory">Friday – Sunday</p>
                    <p>12:00 PM – 12:00 AM</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-copper-400" aria-hidden="true" />
                <a href="tel:+918045678900" className="text-ivory-dim transition-colors hover:text-copper-300">
                  +91 80 4567 8900
                </a>
              </div>

              <div className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-copper-400" aria-hidden="true" />
                <a
                  href="mailto:hello@emberkitchen.com"
                  className="text-ivory-dim transition-colors hover:text-copper-300"
                >
                  hello@emberkitchen.com
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <Button variant="primary" onClick={open} className="w-full sm:w-auto">
              Reserve a Table
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-ivory/10 bg-charcoal-900 sm:aspect-[16/10]">
            <svg viewBox="0 0 800 500" className="h-full w-full opacity-70" aria-hidden="true">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3c332b" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="#171310" />
              <rect width="800" height="500" fill="url(#grid)" />
              <path d="M0 340 C 150 300, 250 380, 400 320 S 650 260, 800 300" stroke="#2b241f" strokeWidth="26" fill="none" />
              <path d="M120 0 C 160 120, 100 220, 180 340 S 260 480, 220 500" stroke="#2b241f" strokeWidth="18" fill="none" />
              <path d="M620 0 C 580 100, 640 200, 590 320 S 560 440, 600 500" stroke="#2b241f" strokeWidth="18" fill="none" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <span className="relative flex h-4 w-4">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-copper-400 opacity-60" />
                  <span className="relative inline-flex h-4 w-4 rounded-full bg-copper-400" />
                </span>
                <div className="border border-ivory/15 bg-charcoal-950/80 px-4 py-2 text-center backdrop-blur-sm">
                  <p className="font-display text-sm text-ivory">EMBER</p>
                  <p className="text-xs text-ivory-faint">Indiranagar, Bengaluru</p>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
