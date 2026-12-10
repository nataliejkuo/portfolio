# natalie kuo · portfolio

My UI/UX and product design portfolio, built from my Figma design with React, TypeScript and Vite.

## Run it

You need [Node.js](https://nodejs.org/) (LTS) and Git.

```bash
git clone https://github.com/nataliejkuo/portfolio.git
cd portfolio
npm install      # first time only
npm run dev      # open http://localhost:5173
npm run build    # production build in dist/
```

## Where things are

```
src/
  content.ts        all text, links and project cards
  styles.css        colors, fonts, spacing, base styles
  App.tsx           page layout + intro
  components/       Sidebar, Projects, Footer (each with its own .module.css)
  assets/           icons and project images
```

## To do

- Add the Coolvetica font file as `public/fonts/coolvetica.woff2`.
- Fill in the LinkedIn, email and resume links in `src/content.ts`, and add `public/resume.pdf`.
- Build the about, playground and case study pages (the menu items are plain text until then).
