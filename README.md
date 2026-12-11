# natalie kuo · portfolio

My UI/UX and product design portfolio, built from my Figma design.

It's a plain static site: no install and no build step.

- `index.html` contains the whole home page: the HTML, the CSS (in the `<style>` tag at the top) and a small script at the bottom.
- `assets/` has the icons, project images, fonts and favicon.
- Sizes are written as `N * var(--u)`, where N is the size in the 1280px Figma frame. `--u` changes with the screen width, so text, icons, images and spacing scale together.

## Preview it

- Quick look: double-click `index.html` to open it in your browser.
- While editing: in VS Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**. The page reloads every time you save.

## To do

- Add the Coolvetica font file as `assets/fonts/coolvetica.woff2`.
- Fill in the LinkedIn, email and resume links (marked `TODO` in `index.html`), and add `resume.pdf` next to `index.html`.
- Build the about and playground pages.
