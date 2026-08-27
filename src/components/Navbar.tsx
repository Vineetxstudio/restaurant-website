import { useEffect, useState } from "react";
import { Menu, X, Flame } from "lucide-react";
import { NAV_LINKS } from "../data/nav";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { useReservation } from "../hooks/useReservation";
import { Button } from "./Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open } = useReservation();
  const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
  const active = useScrollSpy(ids);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal-950/90 backdrop-blur-md border-b border-ivory/10 py-3"
            : "bg-gradient-to-b from-charcoal-950/70 to-transparent py-6"
        }`}
      >
        <nav className="container-ember flex items-center justify-between" aria-label="Primary">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2 font-display text-2xl tracking-[0.08em] text-ivory"
          >
            <Flame className="h-5 w-5 text-copper-400" aria-hidden="true" strokeWidth={1.75} />
            EMBER
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-1 text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive ? "text-copper-300" : "text-ivory/75 hover:text-ivory"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-copper-400 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Button variant="primary" className="!px-6 !py-2.5 text-xs" onClick={open}>
              Reserve a Table
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center p-2 text-ivory lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col bg-charcoal-950 transition-opacity duration-400 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="grain relative flex flex-1 flex-col items-center justify-center gap-8 px-6">
          {NAV_LINKS.map((link, i) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{ transitionDelay: mobileOpen ? `${i * 60}ms` : "0ms" }}
                className={`font-display text-4xl transition-all duration-500 ${
                  mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                } ${isActive ? "text-copper-300" : "text-ivory"}`}
              >
                {link.label}
              </a>
            );
          })}
          <Button
            variant="primary"
            className="mt-4"
            onClick={() => {
              setMobileOpen(false);
              open();
            }}
          >
            Reserve a Table
          </Button>
        </div>
      </div>
    </>
  );
}
