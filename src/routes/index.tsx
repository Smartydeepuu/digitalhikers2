import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Testimonials } from "@/components/site/Testimonials";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Services } from "@/components/site/Services";
import { Doctor } from "@/components/site/Doctor";
import { Journey } from "@/components/site/Journey";
import { Gallery } from "@/components/site/Gallery";
import { Stats } from "@/components/site/Stats";
import { Faq } from "@/components/site/Faq";
import { BookingCta } from "@/components/site/BookingCta";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { clinic, faqs } from "@/lib/clinic";

const title = "Best Dentist in Dhanbad | Dr. Raj's Multispeciality Dental Clinic";
const description =
  "Looking for the best dental clinic in Dhanbad? Dr. Raj's Multispeciality Dental Clinic offers implants, braces, root canal, cosmetic dentistry, painless treatment, and more. Rated 4.9★ with 921+ Google Reviews.";

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalClinic", "LocalBusiness"],
  name: clinic.name,
  alternateName: clinic.nameHindi,
  description,
  telephone: clinic.phone,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
    addressLocality: "Dhanbad",
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviews,
    bestRating: "5",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "13:00",
    },
  ],
  medicalSpecialty: "Dentistry",
  availableService: [
    "Dental Implants",
    "Braces",
    "Ceramic Braces",
    "Root Canal Treatment",
    "Wisdom Tooth Removal",
    "Smile Makeover",
    "Teeth Cleaning",
    "Cosmetic Dentistry",
    "Pediatric Dentistry",
    "General Dentistry",
  ].map((name) => ({ "@type": "MedicalProcedure", name })),
  employee: {
    "@type": "Person",
    name: clinic.doctor,
    jobTitle: "Dental Surgeon & Implantologist",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    { "@type": "ListItem", position: 2, name: "Treatments", item: "/#treatments" },
    { "@type": "ListItem", position: 3, name: "Contact", item: "/#contact" },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "dentist in Dhanbad, dental clinic Dhanbad, dental implants Dhanbad, braces Dhanbad, root canal Dhanbad, Saraidhela dentist",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(clinicSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <WhyChooseUs />
        <Services />
        <Doctor />
        <Journey />
        <Gallery />
        <Stats />
        <Faq />
        <BookingCta />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}