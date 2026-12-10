/**
 * All the words and links on the site. Edit text here.
 */
import tccImage from "./assets/projects/tcc.webp";
import ish28Image from "./assets/projects/28ish.webp";
import gaugeImage from "./assets/projects/gauge.webp";
import trustfallImage from "./assets/projects/trustfall.webp";

export const site = {
  name: "natalie",
  copyright: "nataliekuo@2026",
  intro:
    "is an atlanta-based ui/ux designer working between people, product, and experience. Focusing on shaping digital experiences through visual and design systems.",
  links: {
    // TODO: your LinkedIn profile URL
    linkedin: "https://www.linkedin.com/",
    // TODO: your contact email, e.g. "mailto:you@example.com"
    email: "mailto:",
    // TODO: put your resume PDF in public/ (e.g. public/resume.pdf) or paste a link
    resume: "/resume.pdf",
  },
  hiring: {
    title: "hiring?",
    body: "looking for full time!",
  },
} as const;

export type Project = {
  slug: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  /** Card shape from Figma: tall = 482.8 × 543.2, short = 482.7 × 427 */
  size: "tall" | "short";
  /** Which column the card sits in on desktop/tablet (Figma masonry layout) */
  column: 1 | 2;
};

// Project cards. Copy comes straight from the hover states in Figma.
export const projects: Project[] = [
  {
    slug: "tennessee-caregiver-coalition",
    number: "01",
    title: "tennessee caregiver coalition",
    description:
      "designing a centralized web app for tcc’s volunteer group respite program for their staff, caregivers, and volunteers",
    tags: ["product designer", "nonprofit"],
    image: tccImage,
    imageAlt: "Staff dashboard for the Tennessee Caregiver Coalition web app",
    size: "tall",
    column: 1,
  },
  {
    slug: "28ish",
    number: "02",
    title: "28ish",
    description:
      "building a menstrual cycle experience that brings clarity, empowerment, and intuitive insights to users",
    tags: ["product designer", "developer collaboration"],
    image: ish28Image,
    imageAlt: "Phone screens from the 28ish cycle tracking app",
    size: "short",
    column: 2,
  },
  {
    slug: "gauge",
    number: "03",
    title: "gauge",
    description:
      "got a hot take? spark debates, build communities, and drive meaningful interaction on this hot social media app",
    tags: ["ui/ux designer", "developer collaboration"],
    image: gaugeImage,
    imageAlt: "Four phone screens from the Gauge social app showing a debate post",
    size: "short",
    column: 1,
  },
  {
    slug: "trustfall-marketplace",
    number: "04",
    title: "trustfall marketplace",
    description:
      "in this world, the government is corrupted and money is nonexistent. do you think you can gain others trust and build your way up by trading?",
    tags: ["3d modeling", "product design", "fantasy world"],
    image: trustfallImage,
    imageAlt: "Holographic marketplace interface projected from a wrist device in Trustfall",
    size: "tall",
    column: 2,
  },
];
