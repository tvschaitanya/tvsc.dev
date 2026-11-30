# tvsc.dev

Personal portfolio built with [Astro](https://astro.build).

A single home page (Hero, About, Projects, Skills, Contact), with a blog page for each project.

## Tech

- Astro (static site)
- GSAP for animations (they're turned off for visitors who prefer reduced motion)
- Lucide and Simple Icons for icons
- Light and dark themes, saved in the browser

## Getting started

Requires Node.js 22.23.4 or later and pnpm.

```sh
pnpm install
pnpm dev       # start the dev server
pnpm check     # type-check the project
pnpm build     # build the static site into dist/
pnpm preview   # preview the build
```

## Project structure

```
public/                 Static files (favicon, robots.txt, redirects, images)
src/
  site.ts               Site name, used everywhere
  layouts/Layout.astro  Shared page shell (head, fonts, theme)
  pages/
    index.astro         Home page and its animations
    404.astro           Not-found page
    blogs/              One page per project write-up
  components/
    layout/             Header, Footer (Contact section), ThemeToggle
    sections/           Hero, About, Projects, Skills
    ui/                 Button, SectionLabel, TechnologyIcon
    art/                Illustrations, portrait, architecture diagram
  scripts/              Animations, navigation highlighting, theme switching
  styles/global.css     Colors, fonts, and shared styles
```

## Common changes

| To change | Edit |
| --- | --- |
| Site name | `src/site.ts` |
| Section text, links, and lists | The section's own file in `src/components/sections/` |
| Email and social links | `src/components/layout/Footer.astro` |
| Navigation links | `src/components/layout/Header.astro` |
| Projects list | `src/components/sections/Projects.astro` |
| Colors and fonts | `src/styles/global.css` |

## Adding a blog post

Create a file in `src/pages/blogs/` and wrap the content in the layout with a `title`:

```astro
---
import Layout from '../../layouts/Layout.astro';
---
<Layout title="Post title">
  <p>Post content.</p>
</Layout>
```

Then link to it from the projects list in `Projects.astro`.

## Design

- **Colors:** one palette in both themes: cobalt `#2457EB`, orange `#EB8624`, paper `#F5F4F0`, deep ink `#141820`. Other shades are mixed from these in `global.css`. Don't add new colors.
- **Fonts:** Funnel Display (headings), Funnel Sans (body text), DM Mono (small labels).
- **Style:** keep it clean and restrained. No decorative gradients, background arcs, starbursts, or oversized branding.
- **Motion:** short and subtle, never required to read or use the page, and always off for reduced-motion users.
- **Content:** role is "Cloud & AI Engineer". Don't invent employers, project results, statistics, or articles.

## Notes

- Search engines are blocked for now. `robots.txt` disallows all crawling and the layout sets `noindex`. Remove both when the site should be indexed.
- External links open in a new tab with `rel="noopener noreferrer"`.
