export const clinic = {
  name: "Dr. Raj's Multispeciality Dental Clinic",
  nameHindi: "डॉ. राज'से मल्टीस्पेशलिटी डेंटल क्लिनिक",
  shortName: "Dr. Raj's Dental",
  doctor: "Dr. Rituraj Raj",
  phone: "+91 70331 84080",
  phoneHref: "tel:+917033184080",
  whatsappHref: "https://wa.me/917033184080?text=Hi%2C%20I%27d%20like%20to%20book%20a%20dental%20appointment%20at%20Dr.%20Raj%27s%20Dental%20Clinic",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Dr+Raj's+Multispeciality+Dental+Clinic+Saraidhela+Dhanbad",
  mapsEmbed:
    "https://www.google.com/maps?q=Dr+Raj's+Multispeciality+Dental+Clinic+Saraidhela+Steel+Gate+Dhanbad&output=embed",
  address: {
    line1: "Saraidhela, Opposite New Madan Medical",
    line2: "Steel Gate, Dhanbad",
    region: "Jharkhand",
    postalCode: "826007",
    country: "IN",
  },
  rating: "4.9",
  reviews: 921,
  consultationFee: "₹300",
  hours: [
    { days: "Monday – Saturday", time: "9:30 AM – 2:00 PM, 5:00 PM – 8:30 PM" },
    { days: "Sunday", time: "10:00 AM – 1:00 PM" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const faqs = [
  {
    q: "How much is the consultation fee?",
    a: "A full consultation with Dr. Rituraj Raj is ₹300, and it includes a complete oral examination, diagnosis and a clear written treatment plan with transparent pricing before anything begins.",
  },
  {
    q: "Do braces hurt?",
    a: "Fitting braces is completely painless — there is no drilling or injection. You may feel mild pressure or tenderness for 2–3 days after each adjustment, which settles quickly with soft food and a normal painkiller if needed.",
  },
  {
    q: "How long does a root canal take?",
    a: "Most root canals are completed in a single 45–60 minute sitting using rotary endodontics. Complex or badly infected teeth may need a second short visit, followed by a crown to protect the tooth.",
  },
  {
    q: "Are dental implants painful?",
    a: "The implant is placed under local anaesthesia, so you feel pressure but no pain. Most patients return to work the next day and describe the recovery as easier than a tooth extraction.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. We have a dedicated pediatric approach — fluoride application, sealants, painless fillings and gentle, fear-free handling so your child leaves smiling instead of scared.",
  },
  {
    q: "Can I get an emergency appointment?",
    a: "Yes. Severe pain, swelling, broken teeth and dental trauma are seen on a same-day priority basis. Call +91 70331 84080 and we will fit you in at the earliest slot.",
  },
] as const;

export const testimonials = [
  {
    name: "Ankit Verma",
    tag: "Implant + Braces",
    text: "I got my dental implant and braces done here. Excellent doctor, friendly staff, reasonable charges. Every step was explained before it was done.",
  },
  {
    name: "Priya Sharma",
    tag: "Teeth Cleaning",
    text: "The atmosphere is calming and hygienic. Instruments are opened in front of you, which honestly made me relax within minutes.",
  },
  {
    name: "Rahul Mahato",
    tag: "Root Canal",
    text: "Very professional and painless treatment. I was terrified of root canals and felt absolutely nothing during the procedure.",
  },
  {
    name: "Sneha Gupta",
    tag: "Smile Makeover",
    text: "Dr. Rituraj redesigned my front teeth and the result looks completely natural. I finally smile in photos without hiding my teeth.",
  },
  {
    name: "Mohammad Imran",
    tag: "Wisdom Tooth",
    text: "Wisdom tooth removal took 20 minutes and I was back at work next morning. Clear pricing, no hidden charges at all.",
  },
  {
    name: "Kavita Singh",
    tag: "Kids Dentistry",
    text: "My 6-year-old was crying at the door and laughing by the end. The way the doctor handles children is remarkable.",
  },
] as const;