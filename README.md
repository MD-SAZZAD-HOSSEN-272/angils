## Angils — Cosmetics ecommerce (Next.js + Tailwind)

Modern, professional ecommerce starter for a cosmetics store:

- Browse products, category filters, search, sorting
- Product pages with add-to-cart + wishlist
- Cart with quantity controls and totals
- Checkout flow with an SSL payment integration hook
- SEO essentials (`/sitemap.xml`, `/robots.txt`) + friendly 404

## Run locally

Install dependencies (already installed if you used `create-next-app` here), then run:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Payment (SSL) integration

Connect your payment gateway in:

- `src/app/api/checkout/route.ts`

This route should create a real checkout session (Stripe, etc.) and return a redirect URL or client secret, depending on your flow.

## Deploy

Deploy to Vercel (recommended) or any Node host that supports Next.js.
