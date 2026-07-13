import type { LucideIcon } from "lucide-react";
import { Bug, Home, CircleDot, Rat, Bird, SprayCan } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  slug: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Bug,
    title: "General Pest Control",
    slug: "general-pest-control",
    description:
      "Complete protection against cockroaches, ants, spiders, and common household pests using safe, effective treatments.",
  },
  {
    icon: Home,
    title: "Termite Control",
    slug: "termite-control",
    description:
      "Advanced pre and post-construction termite treatment to protect your property from structural damage.",
  },
  {
    icon: CircleDot,
    title: "Bed Bug Control",
    slug: "bed-bug-control",
    description: "Effective bed bug elimination using heat treatment and targeted chemical applications.",
  },
  {
    icon: Bug,
    title: "Mosquito Control",
    slug: "mosquito-control",
    description:
      "Comprehensive mosquito management including larviciding, fogging, and source reduction.",
  },
  {
    icon: Rat,
    title: "Rodent Control",
    slug: "rodent-control",
    description: "Professional rat and mice removal using baiting, trapping, and exclusion techniques.",
  },
  {
    icon: Bug,
    title: "Lizard Control",
    slug: "lizard-control",
    description: "Safe and humane lizard repellent treatments for homes and commercial spaces.",
  },
  {
    icon: Bird,
    title: "Bird Netting & Proofing",
    slug: "bird-netting",
    description: "Humane bird control solutions including netting, spikes, and deterrent systems.",
  },
  {
    icon: SprayCan,
    title: "Sanitization & Disinfection",
    slug: "sanitization",
    description: "Professional deep cleaning and disinfection services for complete hygiene protection.",
  },
];
