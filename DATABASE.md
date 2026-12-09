# Database model

Prisma schema is in `prisma/schema.prisma`.

| Model | Purpose |
|---|---|
| User | Pi UID, username, app role and login timestamp |
| Merchant | Business profile, country/category and review status |
| Product | Merchant catalogue with Pi-denominated asking price |
| Order / OrderItem | Buyer order and server-calculated line items |
| Payment | Pi payment identifier, txid, state and Platform API response |
| TradeLead | Import/export requests for quotation and trade opportunities |
| ReferenceSnapshot | Timestamped community reference, method and source |
| AuditLog | Append-only record of privileged and payment events |

Do not store Pi access tokens, wallet private keys, seed phrases, or sensitive identity documents in plaintext. Keep payment amounts as decimal values, not floating-point numbers.
