# MFMA website

A responsive, accessible static implementation of the South African National Treasury Municipal Finance Management Act portal. The page recreates the supplied desktop mockup with a branded hero, MFMA information, resource cards, mSCOA feature, updates, support centre and footer.

## Technology

- Semantic HTML5
- Modular modern CSS (custom properties, Grid and Flexbox)
- Small vanilla JavaScript enhancements
- Local SVG icon sprite and logo artwork
- Local, project-owned raster imagery
- No framework, package manager, build process or external runtime dependency

## Project structure

```text
.
├── index.html
├── README.md
├── assets/
│   ├── fonts/
│   ├── icons/sprite.svg
│   └── images/
│       ├── hero/
│       ├── logos/
│       ├── news/
│       └── placeholders/
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── sections.css
│   └── responsive.css
└── js/
    ├── main.js
    └── navigation.js
```

## Run locally

The site works from any basic static server. From this folder, run one of:

```bash
python3 -m http.server 8000
```

or, if PHP is available:

```bash
php -S localhost:8000
```

Then open `http://localhost:8000`. Opening `index.html` directly also works, but a local server more closely matches production hosting.

## Updating content

### Navigation

Edit the links inside `.primary-nav` in `index.html`. Footer groups are separate labelled `<nav>` blocks near the end of the same file. Anchor links should match a section `id`.

### Colours and sizing

Brand colours, type sizes, container widths, radii, shadows and spacing live in `css/variables.css`. Changing a token updates every component that uses it.

### Logos and hero imagery

Logo files are in `assets/images/logos/`. Replace an SVG while keeping its filename, or update the matching `src` in `index.html`.

The production hero image is `assets/images/hero/mfma-hero.jpg`. Replace it with a similarly wide image and keep the filename to avoid editing CSS. The image is deliberately separate from the CSS-built flag geometry and document-search interface. High-resolution PNG source files are retained alongside the optimized JPEGs for future recropping.

### Resource cards

In `index.html`, copy one `<article class="resource-card">` block inside `.resource-grid`, then update the icon reference, heading, copy and link. Grid columns adapt automatically.

### News cards

Add the image to `assets/images/news/`, copy one `<article class="news-card">` block inside `.news-grid`, and update the image path, alt text, badge, date, title, description and link.

### Support details

Edit the contact items in the `#support` section. Keep phone links in international `tel:` form and email links in `mailto:` form.

## JavaScript behaviour

`js/navigation.js` handles the mobile menu, Escape-to-close, link selection and `aria-expanded`. `js/main.js` adds respectful smooth scrolling and lightweight reveal transitions. Essential content remains present and accessible with JavaScript disabled; mobile navigation is shown as a simple link row in that case.

## Accessibility

The implementation includes semantic landmarks, a skip link, logical heading order, visible keyboard focus, labelled controls, minimum-size actions, meaningful image alternatives, reduced-motion handling and keyboard-operable navigation. Any future copy, imagery or colour changes should be checked for WCAG 2.2 AA contrast and meaningful alternative text.

## Deployment

Upload the entire folder to any static host such as GitHub Pages, Azure Static Web Apps, Netlify, Cloudflare Pages or an ordinary web server. Keep the folder structure unchanged. No build command is required; the publish directory is the project root.

Before deploying to the final domain, update the canonical URL and Open Graph image path in `index.html`.

## Browser support

The site targets current versions of Chrome, Edge, Firefox and Safari, plus modern iOS and Android browsers. CSS Grid/Flexbox and custom properties are required. Progressive enhancements safely fall back when Intersection Observer or smooth scrolling is unavailable.
