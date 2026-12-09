# GCV Nexus technical architecture

## Product principles
- Community-led, independent project; not an official Pi Network product.
- $314,159/PI is displayed only as a community reference, never as a live quote, guaranteed redemption price, or settlement rate.
- Checkout amounts are denominated in Pi and agreed by buyer and seller. Never silently convert at the community reference.
- “Pure PI” is an evidence/research module. Wallet ownership or transaction history cannot prove exclusive mining provenance or a separate asset.

## Runtime
- Next.js App Router + TypeScript frontend and server route handlers.
- Pi SDK in the browser for Pi Browser authentication and User-to-App payment initiation.
- Server-only Platform API calls for `/me`, payment approval and completion.
- PostgreSQL + Prisma for users, merchants, catalogue, orders, payments, trade leads, reference snapshots and audit events.
- HTTPS deployment required. Register separate Testnet and Mainnet apps because the network is fixed at app registration.

## Trust boundaries
1. Browser receives Pi access token only after the Pioneer approves SDK authentication.
2. Backend validates the token against Pi Platform API `/me`; do not trust browser-supplied username/UID.
3. Server API key remains in `PI_API_KEY` on the server only.
4. Payment callbacks carry `paymentId` and `txid`; server checks its own order/payment records, approves with Pi, then completes with Pi.
5. Deliver goods/services only after successful server-side completion.
6. Idempotency, webhook/reconciliation, fraud controls, refund/dispute workflow and rate limiting are required before production.

## Pi payment sequence
`Pi.authenticate(['username','payments'], incompletePaymentHandler)` -> POST access token to `/api/pi/verify` -> create an order from server-validated catalogue prices -> `Pi.createPayment` -> `/api/pi/payments/approve` -> user signs in Pi Wallet -> `/api/pi/payments/complete` -> mark order paid.

The supplied API routes demonstrate the server-side `/me`, approve and complete calls. The prototype does not create production orders or claim a payment is live until a registered Pi app, server key, database and complete order-creation flow are configured.

## Modules
- Commerce: merchant onboarding, product catalogue, carts, orders and fulfilment.
- Payments: Pi U2A checkout, payment state machine, reconciliation, refunds/disputes.
- Global trade: RFQs, quotes, Incoterms, logistics milestones and document vault.
- Transparency: independently sourced market observations, merchant-accepted prices, transaction statistics and reference-value history.
- Trust: merchant due diligence, reviewer queue, reputation and appeals.
- Pure PI research: evidence taxonomy and limitations; no claim of chain-level coin provenance absent a validated protocol.

## Security and compliance gates
- Admin MFA and role-based access control.
- Input validation, CSRF protection for cookie sessions, CORS allowlist, rate limiting and audit logs.
- Encryption at rest, signed upload URLs, malware scanning, data retention and deletion workflows.
- Privacy notice, terms, merchant rules, refunds, dispute policy, sanctions/AML and tax/export review for each launch jurisdiction.
- Never request seed phrases, passphrases or private keys from users.
