import { Stethoscope, Pill, Activity, Store } from "lucide-react";

export const SERVICES = [
  {
    key: "doctors",
    title: "Doctors",
    description:
      "Browse doctor profiles across specialties and healthcare systems.",
    bullets: [
      "Search by specialty",
      "Filter by experience, city and gender",
      "View qualifications and experience",
    ],
    icon: Stethoscope,
    cta: "Find Doctors",
  },
  {
    key: "medicines",
    title: "Medicines",
    description: "Look up medicines and read about their uses and precautions.",
    bullets: [
      "Browse by category and dosage form",
      "Read uses, side effects and precautions",
      "Compare medicines side by side",
    ],
    icon: Pill,
    cta: "Explore Medicines",
  },
  {
    key: "diseases",
    title: "Diseases",
    description:
      "Read about symptoms, causes and treatment summaries for common conditions.",
    bullets: [
      "Browse by category and severity",
      "See symptoms and risk factors",
      "Find related doctors and medicines",
    ],
    icon: Activity,
    cta: "Explore Diseases",
  },
  {
    key: "pharmacy",
    title: "Pharmacy",
    description: "Browse pharmacies and the services they list.",
    bullets: [
      "Filter by city, type and home delivery",
      "See services and opening hours",
      "View medicine availability (sample data)",
    ],
    icon: Store,
    cta: "Find Pharmacy",
  },
];
