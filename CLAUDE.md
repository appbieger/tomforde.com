# tomforde.com

Personal website of Stephan Tomforde with CV, projects, and posts. Jekyll in `site/`, components with Bookshop in `component-library/`, edited through CloudCannon, published with GitHub Pages at https://tomforde.com.

This site follows the appbieger website standards: https://github.com/appbieger/web-kit/blob/v1/STANDARDS.md (kit version 1). Read them at the start of every session. Rules in this file only add to them or record approved exceptions.

## Exceptions

- Google Analytics, loaded only after consent: [ADR 0001](docs/adr/0001-keep-google-analytics-with-consent.md).
- Formspree contact form, pending decision: [ADR 0002](docs/adr/0002-keep-the-formspree-contact-form.md).
- Existing Jekyll, npm, and CloudCannon setup stays. No migration to plain HTML.

## Site-specific rules

- The Impressum comes from web-kit (`impressum.de`, operator profile `tomforde`). The privacy policy is the site's own, with the controller block from web-kit (`verantwortlicher.de`).
- Fonts, icons, and PhotoSwipe are served from `site/lib/`. Don't add CDN links. Update a library by replacing its files there.
- Keep CloudCannon working: content stays in the front matter of `site/collections/`, and new components go into `component-library/`.
- Build locally with `npm run start` (needs Ruby and Bundler). The legal texts appear only in the published build.
