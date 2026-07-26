import {
  Cpu,
  GraduationCap,
  Smile,
  ReceiptIndianRupee,
  ShieldCheck,
  HandHeart,
  Sofa,
  Siren,
} from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

const reasons = [
  {
    icon: Cpu,
    title: "Advanced Equipment",
    text: "Digital X-rays, rotary endodontics and modern implant systems for precise, faster treatment.",
  },
  {
    icon: GraduationCap,
    title: "Experienced Dentists",
    text: "Multispeciality team led by Dr. Rituraj Raj, handling routine to complex cases daily.",
  },
  {
    icon: Smile,
    title: "Pain-Free Procedures",
    text: "Effective numbing and gentle technique — most patients feel nothing but light pressure.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Transparent Pricing",
    text: "Written treatment plan and final cost before we begin. No hidden charges, ever.",
  },
  {
    icon: ShieldCheck,
    title: "Sterilized Instruments",
    text: "Autoclaved, sealed instrument packs opened in front of you for every single patient.",
  },
  {
    icon: HandHeart,
    title: "Friendly Staff",
    text: "A calm team that explains, reassures and never rushes you through your appointment.",
  },
  {
    icon: Sofa,
    title: "Comfortable Environment",
    text: "Clean, air-conditioned clinic designed to feel relaxing rather than clinical.",
  },
  {
    icon: Siren,
    title: "Emergency Care",
    text: "Severe pain, swelling or dental trauma seen on same-day priority slots.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Care built to remove every reason to hesitate"
          subtitle="Eight things our patients notice on their very first visit — and the reason families in Dhanbad keep coming back."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 60}>
              <article className="lift h-full rounded-3xl border border-border/70 bg-background p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <reason.icon className="size-5.5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}