# Development roadmap

## Phase 0 — Foundation (current scaffold)
- Responsive web/Pi Browser concept UI.
- Prisma/PostgreSQL domain model.
- Server-side Pi identity verification and payment approval/completion route examples.
- Documentation, environment template and deployment checklist.

## Phase 1 — Secure MVP
- Register distinct Pi Testnet and Mainnet apps; configure HTTPS URLs.
- Provision PostgreSQL; run Prisma migrations.
- Implement app sessions, merchant application API, reviewer/admin roles and catalogue CRUD.
- Implement server-created orders, idempotent payment records, incomplete-payment recovery and reconciliation.
- Test end-to-end on Testnet before any Mainnet switch.

## Phase 2 — Commerce + trust
- Merchant verification workflow, product catalogue, cart, order tracking, fulfilment and refunds.
- Merchant ratings based on verified completed orders; appeals and moderation.
- Operational dashboards and audit exports.

## Phase 3 — Global trade
- RFQ and quotation workflow, trade documents, shipping milestones, customs/export checklist and country-specific partner directory.
- Pilot one trade corridor before broad launch.

## Phase 4 — Transparency + Pure PI research
- Publish methodology, sources, timestamps and confidence levels for market observations.
- Separate merchant asking prices, completed transaction prices, exchange-market data and community reference values.
- Independent review of any “Pure PI” evidence criteria; do not imply coin provenance from wallet history alone.

## Release gates
- No Mainnet launch until security review, Pi Developer Portal review, privacy/terms, dispute/refund handling, operational monitoring and legal review are complete.
