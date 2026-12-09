# GCV Nexus — Simple mobile-first starter (v0.3.0)

A clean, beginner-friendly community commerce concept for Pi Browser and the regular web. The interface focuses on five easy sections: **Home, Shop, Sell, Payments and Global Trade**.

## What is included
- Simple responsive interface with large buttons and clear navigation.
- Home screen with four main actions: Shop, Sell, Pay with Pi and Global Trade.
- Sample marketplace listings and a browser-only listing preview.
- Pi Browser SDK initialization and server-side identity verification route.
- Payment information screen with explicit setup guidance; it does not claim a payment happened.
- Community GCV reference display of **$314,159 per PI**, clearly distinguished from a market price.
- Existing backend foundation, Prisma/PostgreSQL schema and technical documentation.

## Important: preview vs live service
The Shop products and listings created in the browser are sample data and are not published to a shared marketplace. The Global Trade area is a preview. The payment UI does not initiate a real payment in this simplified build. Do not accept real funds until the app is registered correctly, server credentials are configured, payment callbacks are implemented and the full flow has been tested on Pi Testnet.

The proposed **$314,159/PI** figure is a community reference chosen for this project. It is not an official Pi Network valuation, exchange rate, guaranteed redemption price or promise of merchant acceptance. GCV Nexus is an independent community concept and is not affiliated with or endorsed by Pi Network or the Pi Core Team.

## Run locally
Requires Node.js 20.9+ and PostgreSQL for backend routes.

```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Open `http://localhost:3000` in a browser. The public-facing interface can be previewed without Pi credentials. Pi authentication requires opening the deployed app in Pi Browser and registering its URL in the Pi Developer Portal.

## Environment
Set `DATABASE_URL` to your PostgreSQL connection string. Keep `PI_API_KEY` on the server only; never use a `NEXT_PUBLIC_` prefix for secrets. For Testnet set `NEXT_PUBLIC_PI_NETWORK=testnet` and configure the matching app and credentials from the Pi Developer Portal. Verify the current official Pi SDK and API instructions before deployment.

## Deploy checklist
1. Deploy the Next.js project to a host that supports Node.js and HTTPS.
2. Add the environment variables in the hosting dashboard.
3. Provision PostgreSQL and run `npx prisma migrate deploy`.
4. Register the exact HTTPS app URL in the Pi Developer Portal and select the intended network.
5. Configure the matching server-side Pi API key and test authentication on Testnet.
6. Implement and test cart/order pricing, payment preparation, approval, completion, recovery, reconciliation and idempotency before enabling checkout.
7. Add merchant accounts, admin moderation, privacy policy, terms, security review and country-specific legal/tax/export checks before public launch.

See `docs/` for architecture, database, Pi integration, deployment and roadmap notes.
