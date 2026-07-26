import { Star, ShieldCheck, HeartPulse, Sparkles, IndianRupee, Stethoscope } from "lucide-react";

import heroDoctor from "@/assets/dr-rituraj-hero.png.asset.json";
import { clinic } from "@/lib/clinic";
import { CallButton } from "./CtaButtons";
import { QuickAppointmentDialog } from "./QuickAppointmentDialog";

const badges = [
  { icon: Star, label: `${clinic.rating} Rating` },
  { icon: ShieldCheck, label: `${clinic.reviews}+ Google Reviews` },
  { icon: Stethoscope, label: "Experienced Dentists" },
  { icon: Sparkles, label: "Modern Equipment" },
  { icon: HeartPulse, label: "Painless Treatment" },
  { icon: IndianRupee, label: `Consultation ${clinic.consultationFee}` },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-wash pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-primary/10 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 right-[-6rem] size-96 rounded-full bg-secondary/10 blur-3xl animate-float-slow [animation-delay:-4s]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-4 py-2 text-xs font-semibold text-primary shadow-[var(--shadow-soft)] backdrop-blur">
            <span className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-current text-gold" />
              ))}
            </span>
            {clinic.rating}/5 from {clinic.reviews}+ verified patients
          </span>

          <h1 className="mt-6 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.6rem]">
            Creating Healthy Smiles with{" "}
            <span className="text-gradient-primary">Advanced Dental Care</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Experience painless, modern dental treatments from trusted specialists with over{" "}
            {clinic.reviews}+ five-star reviews — right here in Saraidhela, Dhanbad.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuickAppointmentDialog>
              <button
                type="button"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Book Appointment
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </QuickAppointmentDialog>
            <CallButton size="lg" />
          </div>

          <ul className="mt-9 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-3">
            {badges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/70 px-3 py-2.5 text-[13px] font-medium text-foreground/85 backdrop-blur"
              >
                <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative overflow-hidden rounded-4xl border border-white/60 bg-card shadow-[var(--shadow-lift)]">
            <img
              src={heroDoctor.url}
              alt="Dr. Rituraj Raj at Dr. Raj's Multispeciality Dental Clinic in Saraidhela, Dhanbad"
              width={1069}
              height={1476}
              className="h-[420px] w-full object-cover object-top sm:h-[520px] lg:h-[600px]"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/25 to-transparent"
            />
          </div>

          <div className="glass-card absolute -bottom-6 left-4 w-[min(20rem,85%)] rounded-3xl p-4 sm:left-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent/12 text-accent">
                <HeartPulse className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Nervous about the dentist?</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Gentle, fear-free care with numbing before every procedure.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card absolute -top-4 right-4 hidden rounded-2xl px-4 py-3 text-center sm:block">
            <p className="text-display text-2xl font-bold text-primary">1000+</p>
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground">
              Smiles restored
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}