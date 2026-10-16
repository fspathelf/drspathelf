# Project architecture

- Keep the public website and newsletter confirmation experience as separate React Router pages so email confirmation links can open directly.
- Keep legal placeholder documents on separate React Router pages so footer links open directly.
- Keep enterprise, reference, contact, and primary navigation anchors public; retain the existing gate only for legacy content and offer detail actions.
- Validate contact data with the shared Zod schema before building an encoded mailto URL; no contact data is stored or sent by this client-only form.