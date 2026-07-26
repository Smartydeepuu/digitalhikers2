import { useEffect, useState } from "react";
import { Menu, X, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { clinic, navLinks } from "@/lib/clinic";
import { BookButton } from "./CtaButtons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "hidden items-center justify-center gap-6 bg-gradient-deep px-4 py-2 text-xs font-medium text-primary-foreground transition-all duration-300 md:flex",
          scrolled && "md:hidden",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          <Star className="size-3.5 fill-current text-gold" aria-hidden />
          {clinic.rating} rating · {clinic.reviews}+ Google reviews
        </span>
        <span aria-hidden className="opacity-40">|</span>
        <span>Consultation {clinic.consultationFee}</span>
        <span aria-hidden className="opacity-40">|</span>
        <span>Saraidhela, Dhanbad · Same-day emergency care</span>
      </div>

      <div
        className={cn(
          "transition-all duration-300",
          scrolled ? "glass-card mx-3 mt-3 rounded-2xl md:mx-6" : "bg-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        >
          <a href="#home" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-primary text-lg font-bold text-primary-foreground shadow-[var(--shadow-glow)]">
              R
            </span>
            <span className="leading-tight">
              <span className="block text-display text-[15px] font-semibold sm:text-base">
                Dr. Raj's Dental
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-muted-foreground">
                Multispeciality · Dhanbad
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-primary-soft hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <BookButton size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-2xl border border-border bg-card text-foreground xl:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      {open ? (
        <div className="glass-card mx-3 mt-2 rounded-2xl p-4 xl:hidden">
          <ul className="grid grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/85 transition-colors hover:bg-primary-soft hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <BookButton size="sm" className="mt-3 w-full" />
        </div>
      ) : null}
    </header>
  );
}