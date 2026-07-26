import { MapPin, Phone, Clock, MessageCircle, IndianRupee } from "lucide-react";

import { clinic } from "@/lib/clinic";
import { BookButton, CallButton } from "./CtaButtons";
import { Reveal } from "./Reveal";

export function BookingCta() {
  return (
    <section id="book" className="relative overflow-hidden bg-hero-wash py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/3 size-96 rounded-full bg-primary/10 blur-3xl animate-float-slow"
      />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl leading-[1.12] font-semibold sm:text-4xl md:text-[2.9rem]">
            Your Healthy Smile <span className="text-gradient-primary">Starts Today</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Book your consultation today and experience advanced dental care in a safe, comfortable
            and friendly environment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookButton size="lg" />
            <CallButton size="lg" />
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <IndianRupee className="size-4 text-primary" aria-hidden />
            Consultation just {clinic.consultationFee} · Same-day emergency slots available
          </p>
        </Reveal>

        <div id="contact" className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="rounded-4xl border border-border/70 bg-card p-7">
            <h3 className="text-xl font-semibold">Visit the clinic</h3>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  <span className="block font-semibold text-foreground">Address</span>
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}, {clinic.address.region} – {clinic.address.postalCode}
                  <a
                    href={clinic.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-semibold text-primary hover:underline"
                  >
                    Get directions on Google Maps
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Phone className="size-5" aria-hidden />
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  <span className="block font-semibold text-foreground">Phone &amp; emergency</span>
                  <a href={clinic.phoneHref} className="text-primary hover:underline">
                    {clinic.phone}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <MessageCircle className="size-5" aria-hidden />
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  <span className="block font-semibold text-foreground">WhatsApp</span>
                  <a
                    href={clinic.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Chat with the clinic
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Clock className="size-5" aria-hidden />
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  <span className="block font-semibold text-foreground">Opening hours</span>
                  {clinic.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={100} className="overflow-hidden rounded-4xl border border-border/70 bg-card">
            <iframe
              title={`Map showing ${clinic.name} in Saraidhela, Dhanbad`}
              src={clinic.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 lg:h-full lg:min-h-[26rem]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}