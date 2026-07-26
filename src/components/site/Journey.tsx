import { CalendarCheck, MessagesSquare, ScanLine, Stethoscope, Smile } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

const steps = [
  {
    icon: CalendarCheck,
    title: "Book Appointment",
    text: "Call or WhatsApp us and pick a slot that fits your day. No long waiting room queues.",
  },
  {
    icon: MessagesSquare,
    title: "Consultation",
    text: "A relaxed conversation and full oral examination with Dr. Rituraj Raj — ₹300, all inclusive.",
  },
  {
    icon: ScanLine,
    title: "Digital Diagnosis",
    text: "Digital X-rays and photos on screen, so you see exactly what we see before deciding.",
  },
  {
    icon: Stethoscope,
    title: "Treatment",
    text: "Painless, sterile treatment at your pace, with the agreed cost fixed upfront.",
  },
  {
    icon: Smile,
    title: "Healthy Smile",
    text: "Aftercare guidance and follow-ups to keep your smile healthy for years.",
  },
];

export function Journey() {
  return (
    <section className="bg-muted/60 py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Patient Journey"
          title="Exactly what happens, from first call to final smile"
          subtitle="Five clear steps. No surprises, no hidden costs, no uncomfortable unknowns."
        />

        <ol className="relative mt-16 grid gap-8 lg:grid-cols-5">
          <div
            aria-hidden
            className="absolute top-7 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block"
          />
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="relative">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-[var(--shadow-glow)]">
                  <step.icon className="size-6" aria-hidden />
                </span>
                <span className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}