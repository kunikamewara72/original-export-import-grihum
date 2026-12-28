# Grihum Earthy Studio

Premium import-export website focused on international trade, product sourcing and buyer enquiries. The eight primary pages are Home, About, Import & Export, Products, Industries, Global Network, Request a Quote and Contact. Individual product detail URLs are generated from the product directory.

## Run locally

1. Use Node.js 20.9 or newer.
2. Copy `.env.example` to `.env` and fill configured service details.
3. Run `npm install`.
4. Set `DATABASE_URL`, then run `npm run prisma:generate` and `npm run prisma:migrate`.
5. Start with `npm run dev`; build with `npm run build`.

## Configuration

- `DATABASE_URL`: PostgreSQL enquiry storage.
- `OPENAI_API_KEY`, `OPENAI_MODEL`: server-side streamed trade assistant; without a key, it says it is in demo mode.
- `RESEND_API_KEY`, `RESEND_FROM`, `CONTACT_EMAIL`: optional enquiry notification email.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`: private enquiry overview sign-in.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: verified WhatsApp number, digits only; button stays hidden when empty.
- `NEXT_PUBLIC_SITE_URL`: canonical metadata and sitemap URL.

Public contact details: Grihum Earthy Studio, Udaipur, Rajasthan, India · +91 87400 72737 · info@grihumearthystudio.com.

## Notes

- A custom 3D Three.js globe is used on the homepage, with original trade, spice and steel artwork in the product experience.
- Trade network arcs and destinations are clearly labeled illustrative and are not claims of confirmed operations.
- Product grades, origins, dimensions, quantities, availability and terms are confirmed per enquiry rather than invented.
- Inquiry API persists submissions and sends email only when its database and provider settings are configured.
- Product, job and content management remain database/CMS work beyond the current protected enquiry overview. The assistant uses server-side AI integration when configured.
