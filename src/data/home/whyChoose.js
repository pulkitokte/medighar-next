import {
  BookOpen,
  GitCompare,
  UserSearch,
  Store,
  Zap,
  ClipboardList,
} from "lucide-react";

export const FEATURES = [
  {
    title: "Clear Health Information",
    description:
      "Read organized information about medicines and diseases in plain language.",
    icon: BookOpen,
  },
  {
    title: "Compare Medicines",
    description:
      "Put medicines side by side to understand how they differ before you decide.",
    icon: GitCompare,
  },
  {
    title: "Browse Doctors",
    description:
      "Browse doctor profiles by specialty, experience, city and healthcare system.",
    icon: UserSearch,
  },
  {
    title: "Browse Pharmacies",
    description:
      "Look up pharmacies and their services, filtered by city, type and home delivery.",
    icon: Store,
  },
  {
    title: "Fast Search",
    description:
      "Search across doctors, diseases, medicines and pharmacies from one place.",
    icon: Zap,
  },
  {
    title: "Personal Health Tools",
    description:
      "Keep records, appointments, reminders and family profiles together.",
    icon: ClipboardList,
  },
];
