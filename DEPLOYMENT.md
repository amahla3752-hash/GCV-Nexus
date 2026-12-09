# Deployment checklist

1. Use Node.js 20.9+ and a managed PostgreSQL database.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `PI_API_KEY`, `PI_API_BASE_URL`.
3. Install dependencies: `npm install`.
4. Generate Prisma client: `npx prisma generate`.
5. Apply schema: `npx prisma migrate deploy` (create the first migration in development with `npx prisma migrate dev --name init`).
6. Build: `npm run build`; run: `npm start`.
7. Deploy to a public HTTPS host. Configure secrets only in the hosting provider's server environment.
8. In Pi Browser, open `pi://develop.pinet.com`; create one Testnet app and a separate Mainnet app. Network cannot be changed after registration. Configure each app's URL and server API key.
9. Use `NEXT_PUBLIC_PI_NETWORK=testnet` only with the Testnet app and the current Pi SDK sandbox configuration; use `mainnet` only for the Mainnet app. Verify exact SDK init options and API base URL against the current official docs and Developer Portal before release.
10. Test authentication, interrupted payments, duplicate callbacks, wrong order/payment IDs, failed approvals, failed completions and reconciliation on Testnet.

The app is not deployable to Pi Mainnet merely by uploading this ZIP. It must be hosted, configured and registered through Pi's Developer Portal.
