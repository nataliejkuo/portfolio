# natalie kuo · portfolio

My UI/UX and product design portfolio, built from my Figma design with React, TypeScript and Vite.

![Desktop preview](docs/preview-desktop.png)

## Get started

You need [Node.js](https://nodejs.org/) 20.19 or newer and Git.

```bash
git clone https://github.com/nataliejkuo/portfolio.git
cd portfolio
npm install      # install dependencies (first time, or after package.json changes)
npm run dev      # start the dev server at http://localhost:5173
```

## Build

```bash
npm run build    # type-check and build the production site into dist/
npm run preview  # serve the production build locally
npm run lint     # check the code with oxlint
```

## Where things live

| What | File |
| --- | --- |
| Colors, fonts, spacing (design tokens) | `src/styles/tokens.css` |
| Intro text, footer links, "hiring?" bubble | `src/data/site.ts` |
| Project cards (titles, descriptions, tags, images) | `src/data/projects.ts` |
| Left nav + avatar | `src/components/Sidebar.tsx` |
| Project grid and cards | `src/components/ProjectGrid.tsx`, `ProjectCard.tsx` |
| Footer | `src/components/Footer.tsx` |
| Placeholder pages (about, playground, case studies) | `src/pages/ComingSoon.tsx` |

## To do

- Add the Coolvetica font file to `public/fonts/` as `coolvetica.woff2` (or `.otf` / `.ttf`).
- Fill in the LinkedIn, email and resume links in `src/data/site.ts`, and add `public/resume.pdf`.
- Build the about, playground and case study pages.

## Responsive breakpoints

- Desktop (1100px and up): sidebar on the left, two-column project grid, matches the 1280px Figma frame.
- Tablet (700–1099px): avatar and menu move to a header row, two columns stay.
- Mobile (under 700px): single column in project order, footer links stack.
