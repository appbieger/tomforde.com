# 0001. Keep Google Analytics, loaded only after consent

- Status: Accepted
- Date: 2026-12-01

## Context

The appbieger website standards ([web-kit STANDARDS.md](https://github.com/appbieger/web-kit/blob/v1/STANDARDS.md)) allow no analytics. tomforde.com has used Google Analytics 4 to see which pages people read, and the operator wants to keep it. Until now, the script loaded on every page view without consent, which set Google cookies right away.

## Decision

- tomforde.com keeps Google Analytics 4 as an approved exception to the standards.
- Google Analytics loads only after the visitor chooses **Akzeptieren** in a notice at the bottom of the page. **Ablehnen** has the same weight and look. Before a choice, nothing is sent to Google.
- The choice is stored in `localStorage` under `analytics-consent`. **Cookie-Einstellungen** in the footer opens the notice again. Withdrawing consent deletes the `_ga` cookies and reloads the page.
- The notice and loader live in `site/_includes/google-analytics.html`, the styles in `component-library/shared/styles/3-modules/_consent.scss`.
- The privacy policy names consent as the legal basis (Art. 6 (1) (a) GDPR and § 25 (1) TDDDG).

## Consequences

- Analytics only counts visitors who agree, so the numbers drop.
- The site needs the consent notice and the analytics section in its own privacy policy, so it can't use the shared `datenschutz.de` text from web-kit. It still takes the controller's contact details from `verantwortlicher.de`.
- The legal wording is the operator's responsibility and should be reviewed when the law or Google's terms change.
