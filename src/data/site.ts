/**
 * Site-wide links. Replace the TODO values with your real links.
 */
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

export const navItems = [
  { label: "work", to: "/" },
  { label: "about", to: "/about" },
  { label: "playground", to: "/playground" },
] as const;
