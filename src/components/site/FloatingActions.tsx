import { Phone, MessageCircle, CalendarCheck } from "lucide-react";

import { clinic } from "@/lib/clinic";

export function FloatingActions() {
  return (
    <>
      <div className="fixed right-4 bottom-24 z-40 flex flex-col gap-3 md:bottom-8">
        <a
          href={clinic.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid size-13 place-items-center rounded-full bg-accent text-accent-foreground shadow-[var(--shadow-lift)] transition-transform duration-300 hover:scale-110"
        >
          <MessageCircle className="size-6" aria-hidden />
        </a>
        <a
          href={clinic.phoneHref}
          aria-label={`Call ${clinic.phone}`}
          className="relative grid size-13 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-[var(--shadow-glow)] transition-transform duration-300 hover:scale-110"
        >
          <span
            aria-hidden
            className="absolute inset-0 animate-ping rounded-full bg-primary/40 [animation-duration:2.5s]"
          />
          <Phone className="relative size-6" aria-hidden />
        </a>
      </div>

      <div className="glass-card fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 rounded-t-3xl px-4 py-3 md:hidden">
        <a
          href={clinic.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-primary/25 bg-card py-3 text-sm font-semibold text-primary"
        >
          <Phone className="size-4" aria-hidden />
          Call Now
        </a>
        <a
          href="#book"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
        >
          <CalendarCheck className="size-4" aria-hidden />
          Book Appointment
        </a>
      </div>
    </>
  );
}