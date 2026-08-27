import { useState, type FormEvent } from "react";
import { Flame, ArrowRight, Check } from "lucide-react";
import { NAV_LINKS } from "../data/nav";
import { isValidEmail } from "../lib/validation";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./SocialIcons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  }

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <footer className="border-t border-ivory/10 bg-charcoal-950 pt-20">
      <div className="container-ember grid grid-cols-1 gap-14 pb-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 font-display text-2xl tracking-[0.08em] text-ivory">
            <Flame className="h-5 w-5 text-copper-400" aria-hidden="true" strokeWidth={1.75} />
            EMBER
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ivory-dim">Modern Indian Kitchen</p>
          <div className="mt-2 flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="EMBER on Instagram"
              className="text-ivory-faint transition-colors hover:text-copper-300"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="EMBER on Facebook"
              className="text-ivory-faint transition-colors hover:text-copper-300"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="EMBER on YouTube"
              className="text-ivory-faint transition-colors hover:text-copper-300"
            >
              <YoutubeIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-col gap-3">
          <p className="eyebrow mb-1">Navigate</p>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm text-ivory-dim transition-colors hover:text-copper-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="eyebrow mb-1">Contact</p>
          <p className="text-sm text-ivory-dim">28 Indiranagar Main Road</p>
          <p className="text-sm text-ivory-dim">Bengaluru, Karnataka</p>
          <a href="tel:+918045678900" className="text-sm text-ivory-dim transition-colors hover:text-copper-300">
            +91 80 4567 8900
          </a>
          <a
            href="mailto:hello@emberkitchen.com"
            className="text-sm text-ivory-dim transition-colors hover:text-copper-300"
          >
            hello@emberkitchen.com
          </a>
          <p className="mt-2 text-sm text-ivory-dim">Mon – Thu, 12PM – 11PM</p>
          <p className="text-sm text-ivory-dim">Fri – Sun, 12PM – 12AM</p>
        </div>

        <div className="flex flex-col gap-4">
          <p className="eyebrow mb-1">Stay in the loop</p>
          <p className="text-sm leading-relaxed text-ivory-dim">
            Seasonal menus, chef's table invites, and the occasional secret dinner.
          </p>
          {subscribed ? (
            <div className="flex items-center gap-2 border border-copper-500/40 bg-copper-500/10 px-4 py-3 text-sm text-copper-300">
              <Check className="h-4 w-4 shrink-0" />
              You're on the list.
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
              <div className="flex items-stretch border border-ivory/20 focus-within:border-copper-400">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory-faint focus:outline-none"
                  aria-invalid={!!error}
                  aria-describedby={error ? "newsletter-error" : undefined}
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex shrink-0 items-center justify-center bg-copper-500 px-4 text-charcoal-950 transition-colors hover:bg-copper-400"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {error && (
                <p id="newsletter-error" className="text-xs text-red-400">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      <div className="container-ember flex flex-col items-center justify-between gap-3 border-t border-ivory/10 py-7 text-xs text-ivory-faint sm:flex-row">
        <p>© {new Date().getFullYear()} EMBER Modern Indian Kitchen. All rights reserved.</p>
        <p>Designed as a portfolio concept.</p>
      </div>
    </footer>
  );
}
