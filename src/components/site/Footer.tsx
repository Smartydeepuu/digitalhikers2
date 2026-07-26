import { Facebook, Instagram, Youtube, Siren } from "lucide-react";

import { clinic, navLinks } from "@/lib/clinic";

export function Footer() {
  return (
    <footer className="bg-gradient-deep pt-16 pb-28 text-primary-foreground md:pb-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-primary-foreground/15 text-lg font-bold">
                R
              </span>
              <span className="text-display text-base font-semibold">{clinic.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              {clinic.nameHindi}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Multispeciality dental &amp; implant care in Saraidhela, Dhanbad — rated{" "}
              {clinic.rating}★ by {clinic.reviews}+ patients.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href={clinic.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                >
                  <Icon className="size-4.5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase">
              Quick Links
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase">
              Reach Us
            </h2>
            <address className="mt-5 space-y-2 text-sm leading-relaxed text-primary-foreground/70 not-italic">
              <p>
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.region} – {clinic.address.postalCode}
              </p>
              <a href={clinic.phoneHref} className="block hover:text-primary-foreground">
                {clinic.phone}
              </a>
              <a
                href={clinic.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-primary-foreground"
              >
                Google Maps directions
              </a>
            </address>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.16em] text-primary-foreground uppercase">
              Opening Hours
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/70">
              {clinic.hours.map((h) => (
                <li key={h.days}>
                  <span className="block font-semibold text-primary-foreground">{h.days}</span>
                  {h.time}
                </li>
              ))}
            </ul>
            <a
              href={clinic.phoneHref}
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-primary-foreground/12 px-4 py-3 text-sm font-semibold transition-colors hover:bg-primary-foreground/20"
            >
              <Siren className="size-4" aria-hidden />
              Emergency: {clinic.phone}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <p>Dhanbad, Jharkhand · Consultation {clinic.consultationFee}</p>
        </div>
      </div>
    </footer>
  );
}