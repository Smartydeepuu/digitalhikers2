import { useState, type ReactNode } from "react";
import {
  CalendarCheck,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  MessageCircle,
  Copy,
  Check,
  Share2,
} from "lucide-react";
import { z } from "zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";

const treatments = [
  "General check-up",
  "Dental implants",
  "Braces / Aligners",
  "Root canal",
  "Teeth cleaning",
  "Smile makeover",
  "Kids dentistry",
  "Emergency / Pain",
] as const;

const slots = ["Morning (9:30 AM – 2 PM)", "Evening (5 PM – 8:30 PM)", "Earliest available"] as const;

function dateOptions() {
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return [
    { key: "today", label: `Today · ${fmt(today)}`, value: fmt(today) },
    { key: "tomorrow", label: `Tomorrow · ${fmt(tomorrow)}`, value: fmt(tomorrow) },
  ];
}

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  treatment: z.string().trim().max(60),
  date: z.string().trim().max(40),
  slot: z.string().trim().max(60),
  notes: z.string().trim().max(300, "Please keep notes under 300 characters"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "mt-1.5 rounded-2xl border-border/70 bg-background focus-visible:ring-2 focus-visible:ring-ring";

export function QuickAppointmentDialog({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [review, setReview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const dates = dateOptions();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    treatment: treatments[0],
    date: dateOptions()[0].value,
    slot: slots[0],
    notes: "",
  } as { name: string; phone: string; treatment: string; date: string; slot: string; notes: string });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    const d = result.data;
    const message = [
      `Appointment request for ${clinic.name}`,
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Treatment: ${d.treatment}`,
      `Preferred date: ${d.date}`,
      `Preferred time: ${d.slot}`,
      d.notes ? `Notes: ${d.notes}` : null,
      `Clinic: ${clinic.address.line1}, ${clinic.address.line2} – ${clinic.address.postalCode}`,
    ]
      .filter(Boolean)
      .join("\n");

    setReview(message);
  }

  function handleSend() {
    if (!review) return;
    window.open(
      `${clinic.whatsappHref.split("?")[0]}?text=${encodeURIComponent(review)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  }

  async function handleCopy() {
    if (!review) return;
    try {
      await navigator.clipboard.writeText(review);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleShare() {
    if (!review) return;
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title: `Appointment · ${clinic.name}`, text: review });
        return;
      } catch {
        // user dismissed the share sheet
      }
    }
    void handleCopy();
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setSent(false);
      setReview(null);
      setCopied(false);
      setErrors({});
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild className={className}>
        {children}
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            {sent ? "Request sent" : review ? "Review your request" : "Book in 30 seconds"}
          </DialogTitle>
          <DialogDescription>
            {sent
              ? "We'll confirm your slot shortly. You can also call the clinic directly."
              : review
                ? "Check the details below, then send them to the clinic on WhatsApp."
                : `Consultation ${clinic.consultationFee} · Same-day emergency slots available.`}
          </DialogDescription>
        </DialogHeader>

        {sent ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-3xl bg-primary-soft p-4 text-sm">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <p className="leading-relaxed text-muted-foreground">
                Thanks {form.name.split(" ")[0]}! Your request has been sent to the clinic on
                WhatsApp. We'll confirm your slot shortly.
              </p>
            </div>

            <dl className="grid gap-3 rounded-3xl border border-border/70 p-4 text-sm sm:grid-cols-2">
              <SummaryRow label="Name" value={form.name} />
              <SummaryRow label="Mobile" value={form.phone} />
              <SummaryRow label="Treatment" value={form.treatment} />
              <SummaryRow label="Date & slot" value={`${form.date} · ${form.slot}`} />
            </dl>

            {review && (
              <div>
                <p className="text-sm font-medium">Message sent</p>
                <pre className="mt-1.5 max-h-40 overflow-y-auto rounded-3xl border border-border/70 bg-secondary/20 p-4 text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground">
                  {review}
                </pre>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border/70 px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {copied ? (
                      <Check className="size-4 text-primary" aria-hidden />
                    ) : (
                      <Copy className="size-4" aria-hidden />
                    )}
                    {copied ? "Copied" : "Copy message"}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border/70 px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <Share2 className="size-4" aria-hidden />
                    Share
                  </button>
                </div>
              </div>
            )}

            <ClinicDetails />
          </div>
        ) : review ? (
          <div className="space-y-4">
            <dl className="grid gap-3 rounded-3xl bg-primary-soft p-4 text-sm sm:grid-cols-2">
              <SummaryRow label="Name" value={form.name} />
              <SummaryRow label="Mobile" value={form.phone} />
              <SummaryRow label="Treatment" value={form.treatment} />
              <SummaryRow label="Date & slot" value={`${form.date} · ${form.slot}`} />
            </dl>

            <div>
              <p className="text-sm font-medium">Message the clinic will receive</p>
              <pre className="mt-1.5 max-h-48 overflow-y-auto rounded-3xl border border-border/70 bg-secondary/20 p-4 text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground">
                {review}
              </pre>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => setReview(null)}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-border/70 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                Edit details
              </button>
              <button
                type="button"
                onClick={handleSend}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <MessageCircle className="size-4" aria-hidden />
                Send on WhatsApp
              </button>
            </div>

            <ClinicDetails />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="qa-name">Your name</Label>
                <Input
                  id="qa-name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Full name"
                  maxLength={80}
                  autoComplete="name"
                  className={fieldClass}
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="qa-phone">Mobile number</Label>
                <Input
                  id="qa-phone"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="10-digit mobile"
                  inputMode="tel"
                  maxLength={14}
                  autoComplete="tel"
                  className={fieldClass}
                />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="qa-treatment">Treatment</Label>
              <select
                id="qa-treatment"
                value={form.treatment}
                onChange={(e) => set("treatment", e.target.value)}
                className={cn(fieldClass, "h-9 w-full border px-3 py-1 text-sm outline-none")}
              >
                {treatments.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="text-sm font-medium">Preferred date</span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {dates.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => set("date", d.value)}
                    aria-pressed={form.date === d.value}
                    className={cn(
                      "rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                      form.date === d.value
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border/70 text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-sm font-medium">Preferred time</span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => set("slot", s)}
                    aria-pressed={form.slot === s}
                    className={cn(
                      "rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                      form.slot === s
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border/70 text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="qa-notes">Anything we should know? (optional)</Label>
              <textarea
                id="qa-notes"
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                rows={2}
                maxLength={300}
                placeholder="e.g. pain in lower left tooth since 3 days"
                className={cn(fieldClass, "w-full resize-none border px-3 py-2 text-sm outline-none")}
              />
              {errors.notes && <p className="mt-1 text-xs text-destructive">{errors.notes}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <CalendarCheck className="size-4" aria-hidden />
              Review appointment request
            </button>

            <ClinicDetails />
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-foreground">{value}</dd>
    </div>
  );
}

function ClinicDetails() {
  return (
    <div className="rounded-3xl border border-border/70 bg-secondary/20 p-4 text-xs leading-relaxed">
      <p className="text-sm font-semibold text-foreground">{clinic.name}</p>
      <ul className="mt-3 space-y-2 text-muted-foreground">
        <li className="flex gap-2">
          <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
          {clinic.address.line1}, {clinic.address.line2}, {clinic.address.region} –{" "}
          {clinic.address.postalCode}
        </li>
        <li className="flex gap-2">
          <Phone className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
          <a href={clinic.phoneHref} className="font-semibold text-primary hover:underline">
            {clinic.phone}
          </a>
        </li>
        <li className="flex gap-2">
          <MessageCircle className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
          <a
            href={clinic.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            WhatsApp the clinic
          </a>
        </li>
        <li className="flex gap-2">
          <Clock className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
          <span>
            {clinic.hours.map((h) => (
              <span key={h.days} className="block">
                {h.days}: {h.time}
              </span>
            ))}
          </span>
        </li>
      </ul>
    </div>
  );
}