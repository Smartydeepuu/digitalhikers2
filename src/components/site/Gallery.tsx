import beforeAfter from "@/assets/gallery-beforeafter.jpg";
import room from "@/assets/gallery-room.jpg";
import sterile from "@/assets/gallery-sterile.jpg";
import family from "@/assets/gallery-family.jpg";
import receptionAsset from "@/assets/unnamed_3.jpg.asset.json";
import treatmentAsset from "@/assets/unnamed.jpg.asset.json";
import { Reveal, SectionHeading } from "./Reveal";

const items = [
  {
    src: beforeAfter,
    alt: "Before and after smile transformation at Dr. Raj's Dental Clinic",
    caption: "Before & After",
    span: "lg:col-span-2 lg:row-span-2",
    height: "h-72 lg:h-full",
  },
  {
    src: receptionAsset.url,
    alt: "Reception area of Dr. Raj's Multispeciality Dental Clinic, Saraidhela, Dhanbad",
    caption: "Clinic Interior",
    span: "",
    height: "h-56",
  },
  {
    src: room,
    alt: "Modern dental treatment room with digital equipment",
    caption: "Treatment Rooms",
    span: "",
    height: "h-56",
  },
  {
    src: treatmentAsset.url,
    alt: "Dentist treating a patient with modern dental equipment",
    caption: "Modern Equipment",
    span: "",
    height: "h-56",
  },
  {
    src: sterile,
    alt: "Sterilized, sealed dental instruments ready for a patient",
    caption: "Sterilisation",
    span: "",
    height: "h-56",
  },
  {
    src: family,
    alt: "Happy family after a dental check-up in Dhanbad",
    caption: "Happy Patients",
    span: "lg:col-span-2",
    height: "h-56",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="See the clinic before you step inside"
          subtitle="Spotless rooms, sealed instruments, modern chairs and real patient results — take the tour."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.caption} delay={(i % 4) * 70} className={item.span}>
              <figure className="group relative h-full overflow-hidden rounded-3xl border border-border/70 bg-card">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={700}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${item.height}`}
                />
                <figcaption className="glass-card absolute bottom-3 left-3 rounded-full px-4 py-1.5 text-xs font-semibold text-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}