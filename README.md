# Unice Stitches

Online store for Unice Stitches: tailored African fashion for women, men and children, with ready-to-wear shopping and made-to-measure requests.

Built with Next.js 16 (App Router), Clerk (accounts), MongoDB (data), Cloudinary (product photos) and Inngest (Clerk user sync).

## Getting started

```bash
cp .env.example .env   # then fill in the keys
npm install
npm run dev
```

Open http://localhost:3000.

On first start with an empty database, the house collection in `lib/catalog.js` is written to MongoDB. After that, products are managed from the Studio.

## Brand details

Contact email, phone, WhatsApp, studio address, social links and the announcement bar messages live in `config/site.js`. Any value left empty is hidden on the site.

## The Studio (staff area)

`/seller` is where staff add products, edit prices and stock, manage orders and read contact / made-to-measure requests.

Staff sign in at `/seller-login` with a username and password that are separate from customer (Clerk) accounts. To set or change them:

```bash
npm run seller:password -- admin
```

This prints a new password and three values, `SELLER_USERNAME`, `SELLER_PASSWORD_HASH` and `SELLER_SESSION_SECRET`. Put them in `.env` locally and in your host's environment settings. Changing the password signs out every open Studio session. Five wrong attempts from one address lock sign-in for 15 minutes.

## Orders and payment

Checkout requires an account. Orders are placed as **pay on delivery**: the team confirms each order by phone, then moves it through Order Placed, Confirmed, In Production, Shipped and Delivered in the Studio. Customers can follow progress at `/my-orders` or `/track-order` (order number + email).

## Clerk user sync

Point a Clerk webhook (user.created / updated / deleted) at Inngest and serve `/api/inngest`. If the webhook is not set up, customer records are created automatically the first time they sign in.

## Deploying

```bash
npm run build
npm start            # or: npm run start:node  (for hosts that need a server.js entry)
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain so links, the sitemap and social previews are correct.
