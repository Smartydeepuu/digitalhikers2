import { Star, BadgeCheck } from "lucide-react";

import { clinic, testimonials } from "@/lib/clinic";
import { Reveal, SectionHeading } from "./Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Patient Reviews"
          title="921+ neighbours in Dhanbad already trust us"
          subtitle="Real, verified Google reviews from patients who walked in nervous and walked out smiling."
        />

        <Reveal className="mt-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-primary/15 bg-primary-soft/70 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="text-display text-5xl font-bold text-primary">{clinic.rating}★</p>
              <p className="mt-1 text-sm font-medium text-muted-foreground">Average Google rating</p>
            </div>
            <div className="h-px w-16 bg-primary/20 sm:h-16 sm:w-px" aria-hidden />
            <div>
              <p className="text-display text-5xl font-bold text-primary">{clinic.reviews}+</p>
              <p className="mt-1 text-sm font-medium text-muted-foreground">Verified reviews</p>
            </div>
            <div className="h-px w-16 bg-primary/20 sm:h-16 sm:w-px" aria-hidden />
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <BadgeCheck className="size-5 text-accent" aria-hidden />
              Verified on Google
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review, i) => (
            <Reveal key={review.name} delay={(i % 3) * 80}>
              <figure className="lift flex h-full flex-col rounded-3xl border border-border/70 bg-background p-6">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current text-gold" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/85">
                  “{review.text}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border/70 pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground">
                    {review.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{review.name}</span>
                    <span className="block text-xs text-muted-foreground">{review.tag}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}