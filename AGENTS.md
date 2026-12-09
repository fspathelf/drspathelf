# Project architecture

- Keep the public website and newsletter confirmation experience as separate React Router pages so email confirmation links can open directly.
- Keep legal placeholder documents on separate React Router pages so footer links open directly.
- Keep enterprise, reference, newsletter, booking (`#termin`), about, contact, and primary navigation anchors public; retain the existing gate only for legacy content (reached via the footer's "Archiv" link).
- Keep external URLs (booking, newsletter, Linktree, contact e-mail) in `src/lib/links.ts` and newsletter issues in `src/data/newsletter.ts`.
- Design follows the Sanddorn palette (`wald`, `moos`, `blatt`, `papier`, `sanddorn`, `sanddorn-tief` in Tailwind); use `sanddorn` only as a fill or on dark green, and `sanddorn-tief` for orange text on light backgrounds. Fonts are self-hosted via @fontsource; do not add Google Fonts links.
- Validate contact data with the shared Zod schema before building an encoded mailto URL; no contact data is stored or sent by this client-only form.