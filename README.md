# Cenaswesley Portfolio

Personal portfolio website built with HTML, CSS, and JavaScript. The current goal of this codebase is to keep the UI visually identical while making the structure easier to maintain and ready for a future React migration.

## Project Structure

```text
.
├── index.html
├── assets/
├── src/
│   ├── scripts/
│   │   ├── components/
│   │   ├── data/
│   │   ├── utils/
│   │   └── main.js
│   ├── sections/
│   │   ├── hero/
│   │   │   ├── hero.html
│   │   │   └── hero.css
│   │   ├── about/
│   │   ├── professional-experience/
│   │   │   ├── companies/
│   │   │   │   ├── mea.html
│   │   │   │   └── seagate.html
│   │   │   ├── professional-experience.html
│   │   │   └── professional-experience.css
│   │   ├── awards/
│   │   ├── projects/
│   │   ├── creative-portfolio/
│   │   ├── channel/
│   │   └── contact/
│   └── styles/
│       ├── base/
│       ├── responsive/
│       └── main.css
├── eslint.config.js
└── package.json
```

## Naming Rules

- Files and folders use `kebab-case`.
- CSS classes and IDs use `kebab-case`.
- Section names are based on content, such as `professional-experience`, `projects`, and `creative-portfolio`.
- JavaScript modules export clear feature initializers, such as `initVideoPlayer`.
- Comments are written in English and kept short.
- Named JavaScript functions have JSDoc describing their purpose, parameters, and return value.
- Shared account and company data shapes are documented with JSDoc typedefs.

## Code Standards

ESLint enforces an **Airbnb-inspired subset**, not the complete `eslint-config-airbnb` preset.
The baseline is [Airbnb's JavaScript guide](https://github.com/airbnb/javascript), with deliberate
repository conventions: Prettier controls double quotes, line wrapping, semicolons, and trailing
commas; DOM property updates and loop counters are allowed. Native ES modules keep explicit `.js`
extensions so the site works without a bundler. Sequential company loading preserves display order.

Keep comments focused on behavior or constraints that are not obvious from the code. Initializers
query their own section, return early when it is absent, and keep account content separate from
rendering logic. Repeated image-popup initialization prepares new markup without rebinding events.

## CSS Architecture

- `src/styles/base/tokens.css` stores design tokens.
- `src/styles/base/reset.css` stores base element rules.
- `src/styles/base/utilities.css` stores reusable utility classes.
- `src/sections/<section-name>/<section-name>.css` stores the styles for the matching HTML partial.
- `src/styles/responsive/responsive.css` stores responsive overrides for desktop, tablet, and mobile breakpoints.
- `src/styles/main.css` controls the import order.

## HTML Section Modules

- `index.html` is a lightweight shell.
- Each section lives in `src/sections/<section-name>/<section-name>.html`.
- Each section keeps its matching CSS beside it for easier editing.
- The shell loads section HTML modules before initializing JavaScript behavior.
- Professional experience company tabs are defined in `src/scripts/data/professional-experience.data.js`.
- Each professional experience company detail lives in `src/sections/professional-experience/companies/`.

## JavaScript Architecture

- `src/scripts/main.js` is the only module loaded by `index.html`.
- `src/scripts/components/` contains feature-level behavior.
- `src/scripts/utils/` contains shared helpers.
- Third-party libraries are loaded from CDN and used as browser globals.

## Commands

```bash
npm install
npm run lint
npm run format
npm run check
```

For local preview, open `index.html` through a static server so ES modules load correctly.
Use `npm ci` for a reproducible install from `package-lock.json`. Dependencies in `node_modules/`
are generated locally and are not versioned.

## Channel Hub

- `src/scripts/data/channels.data.js` stores platform accounts, profile URLs, and TikTok covers.
- Add TikTok accounts to the platform's `accounts` array with a unique `id`.
- Each account has one profile link; gallery covers do not open individual posts.
- Omit `profileUrl` while a link is unknown; the profile button is hidden until one is provided.
- Add optional `gallerySections` for separate categories within an account, such as Streamer.
- Empty cover arrays display static portrait slots while artwork is being prepared.
- The existing YouTube player and game albums remain in `src/sections/channel/channel.html`.
- Hub layout and responsive rules live in `src/sections/channel/channel-hub.css`.

Example entry in a TikTok account's `covers` array:

```js
{
  src: "./assets/channels/tiktok/voice-acting-cover.jpg",
  alt: "Thai voice acting cover artwork",
  title: "Voice acting highlights",
}
```

Use portrait artwork. The gallery displays covers at a 9:16 aspect ratio with six columns on
desktop, three on tablet, and two on mobile. Only configured accounts appear in the selector.

## Profile Grid

The profile overview keeps its content in `src/sections/about/about.html`; responsive grid areas
and scoped layout overrides live in `src/sections/about/about-profile.css`. These overrides load
after the legacy responsive stylesheet to preserve the existing card surfaces and typography.
