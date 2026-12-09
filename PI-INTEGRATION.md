# Pi Network integration notes

This implementation follows the current official Pi Developer documentation pattern:
- Include `https://sdk.minepi.com/pi-sdk.js` in the frontend and call `Pi.init({ version: "2.0", sandbox: true })` for Testnet/sandbox (false for Mainnet).
- Authenticate with `Pi.authenticate(["username", "payments"], onIncompletePaymentFound)`.
- Verify the returned access token on the server through `GET /v2/me` using `Authorization: Bearer ...`.
- Use `Authorization: Key ...` on server-side Platform API calls. The key is never sent to the browser.
- U2A payment sequence: SDK `Pi.createPayment` -> server `POST /v2/payments/{id}/approve` -> user signs transaction -> server `POST /v2/payments/{id}/complete` with txid.
- Callbacks may retry; routes must be idempotent. Deliver goods/services only after successful server completion.

The demo uses the documented callback signatures `(paymentId)` and `(paymentId, txid)`. Confirm network-specific API settings and app configuration in the live Developer Portal before deployment.
