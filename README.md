# Stephanie Ogbudu — portfolio

Personal portfolio site: business analysis and product design work, case studies, about and contact.

Built with **React 18** and **Vite 5**. Published to **GitHub Pages** automatically by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Editing the content

Almost every word on the site lives in one file: [`src/content.js`](src/content.js).

- **Contact details:** set `email`, `linkedin` and `cvUrl` in `profile`. An empty value hides that link.
- **Projects on the home page:** the `projects` list (order = display order).
- **Case studies:** the `caseStudies` object. Each has `sections`, a `quote`, an `outcome` and a `reflection`.
- **Images:** put files in `src/assets/` (or `public/`), then set `heroSrc` or a figure's `src`. A figure with no `src` is simply not shown.
- **Rule:** never leave `[bracketed]` placeholder text in this file. It would appear on the live site.

Layout lives in `src/pages/` (`Home.jsx`, `About.jsx`, `CaseStudy.jsx`); colours, type and spacing in `src/styles.css`.

## Pages and links

The site uses simple `#` links, so it works on any static host without server setup:

| Link | Page |
| --- | --- |
| `#` | Home |
| `#work` | Home, scrolled to the work section |
| `#about` | About |
| `#contact` | About, scrolled to contact |
| `#quiet-mornings`, `#public-sector`, `#workflow` | Case studies |

## Running it on your computer

Needs [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # once
npm run dev      # live preview at http://localhost:5173
npm run build    # production files in dist/
```

## Publishing on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The **Actions** tab shows the deploy run; when it finishes the site is live at
   `https://<your-username>.github.io/<repository-name>/`.

Name the repository `<your-username>.github.io` to get the shorter address `https://<your-username>.github.io/`.

Photos © their photographers (Imageculture, CS Media).
