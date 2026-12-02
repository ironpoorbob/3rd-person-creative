# 3rd Person Creative

A portfolio website for **3rd Person Creative**—a place to showcase the group's work, introduce the people behind it, and help prospective clients get in touch.

The site is being adapted from the **3dinterior Astro theme** to reflect 3rd Person Creative's identity and the designer's evolving direction. The original theme provides the foundation; its layouts, typography, and components are being updated to suit the new design.

## Current development

- A custom homepage hero with separate desktop and mobile images and an SVG logo.
- Shared navigation featuring the 3rd Person Creative wordmark and contact links.
- An About page being developed from the designer's mock, with reusable, responsive callout and process components.
- Page content stored in `src/content/pages/`, keeping copy and process steps separate from component layout and styling.
- Support for deployment at the site root or under a configurable subfolder.

Local designer references are kept in `design-reference/`, which is excluded from Git.

## Editing About page sections

Edit `src/content/pages/about.md`. Its `sections` array controls what appears on the page and in what order. Each entry has a `type`: `pageIntro`, `aboutHero`, `statsRibbon`, `philosophyHistory`, `team`, `services`, `process`, `people`, or `callout`.

Move an entire entry to reorder it, remove it to hide that section, or add another entry to repeat a component with different content. The `pageIntro`, `services`, `process`, `people`, and `callout` entries contain their copy inside a nested `props` object; the original theme sections still keep their copy inside their components. An optional `props.id` on a process or callout section supplies an HTML anchor, not the component type. Use unique IDs when repeating sections.

```yaml
sections:
  - type: aboutHero
  - type: callout
    props:
      eyebrow: "Have something in mind?"
      headline: "Your Story, Our Mission."
      subheadline: "New idea. Growing business. Fresh perspective. Let's talk."
      linkText: "Start a conversation"
      href: "mailto:hello@3rdpersoncreative.com"
```

Theme sections without editable content can omit `props`. For a process component, its numbered items are in `props.subsections`; this is separate from the top-level `sections` array that orders the page components.

Page intro, services, people, callout, and process sections accept an optional `colorMode` inside `props`:

- `white`: pure white background with dark text.
- `orange`: brand orange background with dark text.
- `light`: brand paper background with dark text.
- `dark`: brand ink background with light text.

Callout defaults to `orange`; process and page intro default to `light`. For example, add `colorMode: dark` alongside `headline` inside a section's `props`, or pass `colorMode="dark"` when using the component directly. The schema validates these four values. The allowed values and shared `SectionColorProps` interface live in `src/types/section.ts`, imported by components and content validation. Palettes live in `src/styles/section-colors.css` and use the shared brand tokens; text, rules, arrows, and link focus outlines adapt together.

`pageIntro` is the two-column page introduction with an H1. Use it once at the start of a page. Its `headline` supports YAML line breaks; optional `headlineEmphasis` adds an italic ending. `subheadline` and `description` supply the two paragraphs, while `tagline` and the `services` array form the bottom sequence. `linkText` and `href` control the link. About links to the Services section at `#services`.

`services` renders a section heading and a `props.subsections` array of practice columns. Each column has `headline`, `tagline`, `description`, and a `services` list. Columns stack at 800px and below; the section defaults to `light`.

`people` renders `props.subsections` as profiles with `name`, `role`, `biography`, and one or two `photos` (each with `src` and `alt`). Photo paths in About content are relative to `about.md`, pointing into `src/assets/img/people/`; Astro validates and optimizes them. Profiles stack below 751px. The default color mode is `light`.

Supported types and required fields are validated in `src/content.config.ts`. New component types must also be handled in the renderer switch in `src/pages/about.astro` before they can be used in content.

The global footer copy and Instagram link are configured in `src/data/footer.ts`. Its copyright year updates when the site is built.

Brand fonts (Manrope and DM Sans) are self-hosted as WOFF2 in `public/fonts/`, alongside their OFL licenses. Original TTF sources are retained in `src/assets/fonts/source/` and are not published as public assets.

## Homepage testimonials

`src/content/pages/home.md` controls the callout below the homepage hero. Use `layout: quotes` with a `quotes` array; each item requires `quote` and `name`, with optional `role` and `organization`. The carousel inherits the callout's `colorMode`, uses manual side arrows and keyboard navigation, and does not autoplay. About keeps the standard callout layout: omit `layout` (or set `standard`) and provide the usual headline/link fields.

## Video sections

`src/components/shared/VideoSection.astro` provides a responsive YouTube embed with a centered 16:9 player (816px maximum width), section heading, and content-width top divider. It uses the shared fonts, margins, and section palettes.

Pass `headline` and `embedUrl` (the iframe's `src` URL, not the full iframe HTML). Optional props are `eyebrow`, `videoTitle` (defaults to the headline), `id`, and `colorMode` (defaults to `light`). YouTube supplies playback and fullscreen controls; the component adds no autoplay or custom player script.

```astro
<VideoSection
  eyebrow={video.eyebrow}
  headline={video.headline}
  embedUrl={video.embedUrl}
  colorMode="light"
/>
```

The Downtown Berkeley page at `/projects/downtown-berkeley/` uses this component. Edit `src/content/project-pages/downtown-berkeley.md` for its page title, description, headline, and ordered sections. Sections use `type: projectIntro`, `projectHero`, `projectStory`, `projectInfo`, `projectGallery`, or `video`, with nested `props`; the `projectPages` collection validates these entries. Start with one `projectIntro` for the H1, description, and optional section links. The optional page-level `backLink` object contains `text`, `href`, and optional `colorMode` (light by default); the page renders it before the sections using shared `BackLink.astro`. It is independent of the intro. `projectHero` supplies an H2, eyebrow, description, client/year, and an imported image with alt text and optional caption. Image paths are relative to the Markdown entry. All six components accept the shared `colorMode` options. `src/pages/projects/[slug].astro` generates a page for each content filename. The Berkeley video uses the supplied YouTube video `8yVtRXOCGD4`. Service detail pages now use `src/content/service-pages/*.md` and render under `/services/<slug>/`. There is no services index yet.

### Service pages and shared detail layout

`/services/place-branding/` follows the supplied overview layout: intro, Berkeley column story, YouTube video, and Mesa stacked story. Edit `src/content/service-pages/place-branding.md` to change its copy, assets, colors, and order. The intro links target the two story IDs.

Projects and services share `detailPageSchema` in `src/content.config.ts` and `src/layouts/DetailPage.astro`, including the section renderer, navigation, footer, and page-level BackLink. Their dynamic route files only load the appropriate collection. Add future section types to the shared schema and layout once. The existing Berkeley case-study page remains independently editable in its project content entry.

### Bottom contact CTA

Project and service detail entries can provide a page-level `cta` object alongside `backLink` and `sections`:

```yaml
cta:
  headline: "Have a place branding project in mind?"
  linkText: "Let’s talk"
  href: "/contact/"
  colorMode: light
```

The shared detail layout renders `DetailCTA.astro` after the sections and before the footer. It uses a content-width top divider, heading, and red button with a thin arrow; the row stacks on mobile. Links support base-path deployments. Both current detail pages include this CTA.

### Project gallery

Use `type: projectGallery` with nested `props`: `headline`, optional `eyebrow`, and an `images` array of `src`, `alt`, and optional `caption`. It supports the shared `colorMode` options (light default) and optional anchor `id`. Images appear in two columns, switching to one on phones, with generous spacing between rows and below the final captions. The Berkeley example sits after the video; the street scene and logo temporarily stand in for the final two campaign images.

### Project information section

Use `type: projectInfo` with nested `props`. Its `subsections` array renders text blocks in two columns. Each block has an optional `eyebrow`, a `headline`, and a `paragraphs` array. A `feature` uses the same text fields plus an `image` (`src`, `alt`, optional `caption`) for the image-and-text row below the divider. Both rows stack on phones. Shared `colorMode` options and an optional anchor `id` are supported; the default color is light.

### Project story layouts

Use `type: projectStory` with nested `props`. Set `layout: columns` (default) for paired text/image columns, or `layout: stacked` for full-width copy followed by an image grid. Both stack responsively on phones and support `colorMode: white | light | orange | dark`.

The section accepts `eyebrow`, `headline`, optional `subheadline`, and optional `paragraphs` (an array). Each item in `subsections` contains an `image` with `src`, `alt`, and optional `caption`, plus optional `headline` and `paragraphs`. For the stacked layout, use section-level paragraphs and image-only subsections; any subsection copy is also preserved above the gallery when switching layouts. Images use a consistent frame with the full image visible.


## Project previews

Project cards and teasers use `src/data/projects.ts`. Each project can supply `teaser.subheadline`, `teaser.description`, and an ordered `teaser.images` array of imported assets and alt text. Each image may also have a `caption`; nonblank captions appear below that image, while omitted, empty, or whitespace-only captions produce no caption element. Add optional `href` to an image for a right-aligned “Visit website” link opening in a new tab. The caption/link row is omitted when both fields are blank. The card thumbnail (`image`) is separate; previews without gallery images fall back to it. Every popup includes a “Let's Talk” link to `/contact/`, using the configured base path. Cards open previews without a separate link, and the portfolio filter row is omitted.

Add an optional `teaser.clients` array of client names to display a Clients list below the project description. Omitted or empty lists render no section.

The Projects listing retains thumbnail-triggered popup carousels. The new Downtown Berkeley detail page is available directly at `/projects/downtown-berkeley/`; links from the listing have not been added yet.

The contact page adapts the theme layout with copy, email addresses, and project types in `src/data/contact.ts`. “Send inquiry” validates the required name, email, and message, then opens a prefilled email to `hello@3rdpersoncreative.com` with all four fields. Visitors must send it from their email app; no backend or delivery service is used. Direct email links remain available as a fallback.

The thumbnail opens a responsive modal with previous/next image controls and arrow-key navigation. Escape, the close button, or clicking the backdrop closes it and restores focus to the card. Click an image or its magnifying-glass icon to switch the same dialog to an expanded dark image viewer. Zoom controls and touch pinch gestures enlarge the image up to 4× its fitted size; drag to pan. Previous/next controls browse the gallery and reset zoom for each image. Arrow keys browse, or pan when the zoomed image area has focus. The upper-right X or Escape returns to the current preview slide; Escape again closes the preview. Larger images (up to 2400px wide, without upscaling source files) load only when the expanded viewer is used.

## SEO and Apache hosting

Production metadata uses `https://www.3rdpersoncreative.com`. Build without `--base` for the production domain root. Canonical links, social metadata, and Organization JSON-LD share this configured origin.

Astro generates `sitemap-index.xml` and `sitemap-0.xml` during builds. `robots.txt` allows crawling and points to the sitemap. Blog routes have been removed, so demo posts are not published. Blog components and layout remain available for future work. Demo entries have been deleted; `src/content/blog/.gitkeep` preserves the empty folder. Restore routes only when real posts are ready.

`public/.htaccess` is copied into the build output. On Apache, it redirects HTTP and non-www requests for 3rdpersoncreative.com to HTTPS with www, preserving paths and queries. It does not redirect bobconlon.com preview traffic. Upload the hidden `.htaccess` file along with the other output files; the host must support `mod_rewrite` and allow `.htaccess` rules. Astro dev and Cloudflare hosting do not execute Apache rules.

For the bobconlon.com preview, robots directives must be managed in that domain's root `robots.txt`; a file under `/3rd-person/` is not a domain-level robots policy. To generate preview-origin metadata and sitemaps, use `npm run build -- --base=/3rd-person/ --site=https://www.bobconlon.com`.

## Git commit guard

Husky blocks direct commits on `main`. Create or switch to a feature branch and open a PR. `npm install` / `npm ci` activates the hooks through the `prepare` script; run `npm run prepare` to reactivate them in an existing checkout. The hook is `.husky/pre-commit`. It currently checks only the branch; linting and tests are not configured.

## Development and builds

Use Node.js **22.12 or newer**.

```bash
npm install
npm run dev
```

Build for the site root:

```bash
npm run build
```

Build for the current preview location, `https://www.bobconlon.com/3rd-person/`:

```bash
npm run build -- --base=/3rd-person/
```

Upload the contents of `dist/client/3rd-person/` into the host's `/3rd-person/` folder. Root builds output the site to `dist/client/`.

<br />

---

## Original theme documentation

The documentation below describes the original **3dinterior** theme, including its features, customization guidance, credits, and license. Some descriptions reflect the starting theme rather than the current 3rd Person Creative site.

---

<br />

# 🌆 3dinterior

<img src="./public/img/lighthouse-v-score.png" align="right"
     alt="100/100 Performance Score" width="230" height="245">

**Free Astro theme built for architects and design studios.** Blazing-fast performance meets stunning minimalist design.

<p align="center">
  <a href="https://astro.build">
    <img src="https://img.shields.io/badge/Astro-7.0-FF5D01?logo=astro&logoColor=white&style=for-the-badge" alt="Astro v7" />
  </a>
  <a href="https://tailwindcss.com">
    <img src="https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge" alt="Tailwind CSS v4" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="MIT License" />
  </a>
</p>

## 📌 Key Features

- ✅ **100/100 Lighthouse score** - Optimized for performance
- ✅ **Portfolio-first design** - Showcase projects beautifully
- ✅ **Mobile-responsive** - Target different devices
- ✅ **Zero JavaScript** (optional) - Fast by default
- ✅ **Easy customization** - Tailwind + clean components

![3dinterior Theme Screenshot](./public/img/mac-3dinterior-preview.png)

---

## 🚀 Quick Start
```bash
# Clone and install
git clone https://github.com/nearmelab/3dinterior.git
cd 3dinterior
pnpm install

# Start dev server
pnpm dev
```

Visit `localhost:4321` - that's it! 🧑‍🚀

## Building for a subfolder

Use Node.js 22.12 or newer. The build defaults to the site root:

```bash
npm run build
```

To serve the site at `https://example.com/designer-preview/`, pass Astro's base flag:

```bash
npm run build -- --base=/designer-preview/
```

With the current Cloudflare adapter, the static files are written to
`dist/client/designer-preview/`. Copy that directory's contents into the
`designer-preview` folder on your host. Root builds write the site to `dist/client/`.
The base flag controls the URL path, not the domain.

For local development with the same path:

```bash
npm run dev -- --base=/designer-preview/
```

Open `/designer-preview/` on the local dev server. Omit `--base` to return to `/`.

When adding pages, use `withBase('/about')` from `src/utils/paths.ts` for internal
links and public asset URLs. Shared `Button` and `NavLink` components apply it
automatically, so pass them unprefixed paths. Import images from `src/assets/`; Astro handles their base path,
along with bundled CSS, scripts, and CSS `url()` references. External URLs and
fragment links such as `#contact` do not need a base path.

After either build, check its generated URLs with
`node scripts/check-build-paths.mjs` (root) or
`node scripts/check-build-paths.mjs /designer-preview/` (subfolder).

---

## 🎨 Customization

**Colors & Fonts:**
Edit `src/styles/global.css`

**Content:**
- Images: Replace in `src/assets/img/`
- Contact: Edit `src/pages/contact.astro`

**Components:**
All components in `src/components/` use standard Astro + Tailwind

---

## 📸 Image Credits

All images are sourced from [Pexels](https://pexels.com) and are free to use under the Pexels License.

For full attribution details, see **[src/assets/attribution.md](./src/assets/attribution.md)**.

---

## 🤝 Contributing

Found a bug? Want to improve something? PRs welcome!

1. Fork the repo
2. Create your branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details.

**Free to use for personal and commercial projects.**

---

## ⭐ Show Your Support

If you found this theme helpful, give it a star on GitHub!

Designed from 🫀 by [Nearmelab](https://nearmelab.digital)

[![Built with Astro](https://astro.badg.es/v2/built-with-astro/medium.svg)](https://astro.build)
