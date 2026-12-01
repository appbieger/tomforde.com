# 0002. Keep the Formspree contact form

- Status: Proposed
- Date: 2026-12-01

## Context

The appbieger website standards allow no contact forms. tomforde.com has a contact page that sends messages through Formspree, which the privacy policy already describes. Data reaches Formspree only when a visitor submits the form.

## Decision

Pending the operator's decision: keep the Formspree form as an exception, or replace it with the protected email address from web-kit (`contact-protect.js`).

## Consequences

- Keeping it: one more processor in the privacy policy, and messages pass through Formspree.
- Replacing it: no third party, but visitors need their own email program.
