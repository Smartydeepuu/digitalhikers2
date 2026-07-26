import { CheckCircle2, Quote } from "lucide-react";

import doctorAsset from "@/assets/unnamed_2.jpg.asset.json";
import teamAsset from "@/assets/unnamed_1.jpg.asset.json";
import { clinic } from "@/lib/clinic";
import { BookButton } from "./CtaButtons";
import { Reveal } from "./Reveal";

const highlights = [
  "Years of hands-on experience across implants, orthodontics and endodontics",
  "Patient-focused: every option, cost and alternative explained before you decide",
  "Gentle treatment protocol built for anxious and first-time patients",
  "Modern techniques — digital diagnosis, rotary endodontics, guided implants",
  "Friendly communication in Hindi and English, with zero rush",
];

export function Doctor() {
  return (
    <section id="about" className="bg-surface py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-4xl border border-border/60 shadow-[var(--shadow-lift)]">
            <img
              src={doctorAsset.url}
              alt={`${clinic.doctor}, chief dental surgeon at ${clinic.name}`}
              width={900}
              height={700}
              loading="lazy"
              className="h-[380px] w-full object-cover sm:h-[460px]"
            />
          </div>
          <div className="glass-card absolute -right-2 -bottom-8 w-56 rounded-3xl p-4 sm:-right-6 sm:w-64">
            <img
              src={teamAsset.url}
              alt="Dental team of Dr. Raj's Multispeciality Dental Clinic in Dhanbad"
              width={600}
              height={400}
              loading="lazy"
              className="h-28 w-full rounded-2xl object-cover"
            />
            <p className="mt-3 text-xs leading-relaxed font-medium text-muted-foreground">
              A full multispeciality team supporting every treatment.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Meet Your Dentist
          </span>
          <h2 className="mt-5 text-3xl leading-[1.15] font-semibold sm:text-4xl">
            {clinic.doctor}
            <span className="mt-2 block text-base font-medium text-muted-foreground">
              Implantologist &amp; Multispeciality Dental Surgeon
            </span>
          </h2>

          <div className="mt-6 rounded-3xl border border-border/70 bg-background p-5">
            <Quote className="size-5 text-primary" aria-hidden />
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">
              “Most people don't fear the dentist — they fear not knowing what's about to happen.
              So we slow down, show you your scans, explain every step, and only then begin.”
            </p>
          </div>

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <BookButton className="mt-8" size="md">
            Meet the Doctor
          </BookButton>
        </Reveal>
      </div>
    </section>
  );
}