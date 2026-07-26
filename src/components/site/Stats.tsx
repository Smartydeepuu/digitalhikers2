import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 921, suffix: "+", label: "Google Reviews" },
  { value: 4.9, suffix: "★", label: "Average Rating", decimals: 1 },
  { value: 1000, suffix: "+", label: "Happy Smiles" },
  { value: 10, suffix: "+", label: "Dental Specialities" },
];

function useCountUp(target: number, active: boolean, decimals = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const duration = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((target * eased).toFixed(decimals)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, decimals]);

  return value;
}

function StatItem({
  value,
  suffix,
  label,
  decimals,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  active: boolean;
}) {
  const count = useCountUp(value, active, decimals ?? 0);
  return (
    <div className="text-center">
      <p className="text-display text-4xl font-bold text-primary-foreground sm:text-5xl">
        {(decimals ? count.toFixed(decimals) : Math.round(count).toLocaleString("en-IN")) + suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-primary-foreground/75">{label}</p>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="px-4 py-4 sm:px-6">
      <div
        ref={ref}
        className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-4xl bg-gradient-deep px-6 py-14 md:py-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -right-10 size-64 rounded-full bg-white/10 blur-3xl animate-float-slow"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 left-10 size-56 rounded-full bg-accent/20 blur-3xl animate-float-slow [animation-delay:-3s]"
        />
        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}