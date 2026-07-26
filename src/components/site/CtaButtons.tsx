import type { ReactNode } from "react";
import { Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { clinic } from "@/lib/clinic";

export function BookButton({
  className,
  children = "Book Appointment",
  size = "md",
}: {
  className?: string;
  children?: ReactNode;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <a
      href="#book"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
        size === "sm" && "px-5 py-2.5 text-sm",
        size === "md" && "px-6 py-3 text-sm sm:text-base",
        size === "lg" && "px-8 py-4 text-base",
        className,
      )}
    >
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

export function CallButton({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <a
      href={clinic.phoneHref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-card font-semibold text-primary shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
        size === "sm" && "px-5 py-2.5 text-sm",
        size === "md" && "px-6 py-3 text-sm sm:text-base",
        size === "lg" && "px-8 py-4 text-base",
        className,
      )}
    >
      <Phone className="size-4" aria-hidden />
      Call Now
    </a>
  );
}