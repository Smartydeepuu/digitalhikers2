import {
  Bolt,
  Braces as BracesIcon,
  Sparkles,
  Activity,
  Smile,
  Scissors,
  Droplets,
  Baby,
  Gem,
  ArrowUpRight,
} from "lucide-react";

import implants from "@/assets/svc-implants.jpg";
import braces from "@/assets/svc-braces.jpg";
import cosmetic from "@/assets/svc-cosmetic.jpg";
import rct from "@/assets/svc-rct.jpg";
import smile from "@/assets/svc-smile.jpg";
import wisdom from "@/assets/svc-wisdom.jpg";
import cleaning from "@/assets/svc-cleaning.jpg";
import kids from "@/assets/svc-kids.jpg";
import { Reveal, SectionHeading } from "./Reveal";

const services = [
  {
    icon: Bolt,
    title: "Dental Implants",
    text: "Permanent, natural-looking tooth replacement placed with precision planning — chew and smile normally again.",
    image: implants,
    alt: "Dental implant and aligner model used for tooth replacement treatment",
  },
  {
    icon: BracesIcon,
    title: "Braces",
    text: "Metal braces that straighten crowded or gapped teeth with a clear timeline and monthly monitoring.",
    image: braces,
    alt: "Teenage patient smiling with orthodontic braces",
  },
  {
    icon: Sparkles,
    title: "Ceramic Braces",
    text: "Tooth-coloured brackets for adults and professionals who want to align teeth discreetly.",
    image: cosmetic,
    alt: "Ceramic dental crowns and veneers on a clean surface",
  },
  {
    icon: Activity,
    title: "Root Canal Treatment",
    text: "Single-sitting rotary root canals that save the tooth and end the pain — comfortably.",
    image: rct,
    alt: "Dentist holding instruments beside a tooth model for root canal treatment",
  },
  {
    icon: Smile,
    title: "Smile Designing",
    text: "Veneers, reshaping and whitening planned around your face for a natural, confident smile.",
    image: smile,
    alt: "Close-up of a bright designed smile after cosmetic dentistry",
  },
  {
    icon: Scissors,
    title: "Wisdom Tooth Removal",
    text: "X-ray guided surgical extraction of impacted wisdom teeth with quick, guided recovery.",
    image: wisdom,
    alt: "Digital panoramic dental X-ray on a clinic monitor",
  },
  {
    icon: Droplets,
    title: "Teeth Cleaning",
    text: "Ultrasonic scaling and polishing that removes tartar, stains and bleeding gums in one visit.",
    image: cleaning,
    alt: "Ultrasonic scaler cleaning and polishing teeth",
  },
  {
    icon: Baby,
    title: "Children's Dentistry",
    text: "Fear-free fillings, fluoride and sealants with playful, patient handling for little ones.",
    image: kids,
    alt: "Happy child holding a toothbrush in a dental chair",
  },
  {
    icon: Gem,
    title: "Cosmetic Dentistry",
    text: "Whitening, composite bonding and crowns that refine colour, shape and symmetry.",
    image: cosmetic,
    alt: "Ceramic dental crowns prepared for cosmetic dentistry",
  },
];

export function Services() {
  return (
    <section id="treatments" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-32 size-80 rounded-full bg-secondary/8 blur-3xl animate-float-slow"
      />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Treatments"
          title="Multispeciality dental care under one calm roof"
          subtitle="From a simple cleaning to full implant rehabilitation — diagnosed digitally, priced transparently, delivered painlessly."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 80}>
              <article className="lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="glass-card absolute bottom-3 left-3 grid size-11 place-items-center rounded-2xl text-primary">
                    <service.icon className="size-5" aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                  <a
                    href="#book"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                  >
                    Learn More
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}