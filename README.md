# NIOS Study Store

A clean, independent learning-resource marketplace rebuilt in React **JavaScript/JSX**, Node.js/Express and PostgreSQL. The design takes the original project’s warm ivory, electric violet, mint, amber and floating document-cover direction and adds cohesive mobile shopping flows.

## Start locally

Requires Node.js 20+ and npm.

```bash
npm ci
cp .env.example .env
npm run dev
```

Visit http://localhost:5173. The API runs at http://localhost:5000. Keep the illustrative DATABASE_URL empty or unchanged to use the in-memory demo. Demo accounts and orders are temporary and reset when the server restarts; use fake data only.

- Browse Class 10 / Class 12, search, filter by category, sort, inspect product details, preview sample formats, and use a persistent local cart.
- Register a demo customer, sign in, complete a simulated order, and view order history.
- Use **Open demo admin** on the sign-in page to create/edit/archive sample product listings.
- Demo admin (development preview only): `admin@nios.test` / `DemoStore!12345`. These credentials do not exist in PostgreSQL.
- Mock checkout never charges money. A buyer can download an original one-page practice worksheet from order history. Demo purchases never unlock private uploads.

## Architecture

- `client/`: Vite + React JSX, React Router, Lucide, responsive custom CSS.
- `server/`: Express 5, pg connection pool, HTTP-only session cookies, scrypt passwords, role checks, validated API routes and protected file delivery.
- `server/db/`: idempotent PostgreSQL migrations, optional sample catalogue seed and explicit admin creation command.
- `shared/catalog.js`: illustrative mock catalogue, categories and accurate paise-to-INR display.
- `server/payments.js`: Razorpay order and captured-payment signature verification; no live payment by default.
- `server/files.js`: admin-only private PDF storage and paid-order entitlement checks. Public APIs never expose live file keys.
- `qa/browser_test.py`: automated desktop/mobile browser test, mock checkout, authorization and admin flow.

## What needs configuring before launch

1. **PostgreSQL:** Create a hosted PostgreSQL database (e.g. Neon) and set the real `DATABASE_URL` in your hosting environment. Do not commit it. Run `npm run db:migrate` against the intended database. Optionally seed illustrative products using `npm run db:seed`.
2. **Admin account:** Set a real `ADMIN_EMAIL` and strong `ADMIN_PASSWORD` privately, run `npm run db:admin`, then remove the credentials from the runtime environment. The command only creates a new user; it does not overwrite an existing user.
3. **Real catalog/PDFs:** Add names, subjects/codes, academic sessions, accurate prices, descriptions and your licensed PDF files in the admin dashboard. Set `PRIVATE_FILES_DIR` to a persistent, access-controlled volume outside `dist` and `client/public`. Upload the file, save the product, and turn off the sample flag only when the actual product is ready. Paid receipts preserve the purchased file key. Configure backups and scanning for real uploads.
4. **Razorpay:** Create your merchant account, complete verification, configure payment capture, and supply `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and a separate `RAZORPAY_WEBHOOK_SECRET`. Register your HTTPS endpoint `/api/payments/webhook` for `payment.captured` and `order.paid`. Start with test keys on a separate staging database; in a production-mode staging environment set `ENABLE_TEST_PAYMENTS=true` to exercise test checkout. Test payment, cancellation, pending/replayed webhook, entitlement and reconciliation before going live. Switch to live keys and set `ENABLE_LIVE_PAYMENTS=true` only when approved. Test-mode orders do not grant live-mode file access. See [Razorpay Standard Checkout](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps).
5. **Hosting/domain:** Deploy as a Node service (`npm ci`, `npm run build`, `npm start`) using HTTPS, `NODE_ENV=production`, and `APP_ORIGIN` equal to your exact public origin (no trailing slash). This serves the built frontend and API on one origin. Set environment variables using the hosting dashboard.
6. **Production readiness:** Confirm your actual business name, independent-brand wording, support email, refund/cancellation process, privacy/terms, tax/invoice requirements and rights to the resources. Replace the illustrative policy pages. Configure and validate the email relay below. Add transactional notifications, a provider refund/reconciliation workflow and production observability before taking payments publicly.

No real credentials, PDFs, customer records, live payments or production database were used during development.

## Accounts, email and admission help

- From My account choose **Send verification link**. From Sign in choose **Forgot password?**. Links expire in 30 minutes. Each new request replaces the previous link for that purpose. Only a token digest is stored. A reset revokes existing sessions. Link tokens are URL fragments and require explicit form submission.
- On localhost the in-memory demo shows an **Open demo link** in the browser. No email is sent. Anyone with access to that demo can reset a mock account. Never use real information, expose a demo through a public proxy or reuse passwords. For isolated PostgreSQL testing only, NODE_ENV=test with LOCAL_MAIL_PREVIEW=true allows the same behavior on loopback. Production never returns links.
- For real delivery set APP_ORIGIN to the exact HTTPS origin, MAIL_ENDPOINT to a trusted HTTPS relay and MAIL_TOKEN to its bearer credential. The server POSTs JSON with fields `to`, `purpose` (verify or reset), `link` and `expiresInMinutes`. The relay must accept a 2xx response contract, choose the appropriate template, and send from a verified domain. Keep tokens and message bodies out of logs. Configure monitoring, retries, bounce handling and sender authentication. Recovery acknowledgements are deliberately generic. No relay is bundled. Missing delivery settings return 503. Test both flows in staging before accepting orders.
- PostgreSQL customers need verified email for checkout and admission help. Existing customers start unverified after migration. Sign in and select **Admission help** to request independent guidance by class and topic. The store uses the account email for manual follow-up. No student ID, documents or application fees are requested. Staff should contact the student separately before marking Contacted, then close the request. Changes appear on refresh. Configure retention and deletion for contact data before launch.
- In Admin, **Order review** marks an order reviewed without changing its payment state or unlocking files. Only a verified provider capture can mark a PostgreSQL order paid. Keep test and live data on separate databases and volumes. Private files remain the operator’s responsibility. Do not delete historical PDF versions while customers hold entitlements. The upload checks size and PDF header only. Scan and review files before publishing. Upload only original or appropriately licensed material, never completed assessments.
- Before upgrading, back up both database and file volume. Apply `npm run db:migrate` before starting the new server. It adds account links, verification, admission requests and review flags without replacing existing records. Archive illustrative listings before opening sales. Use a separate restricted application role, HTTPS, protected backups, request limits and a tested restore procedure.

## Checks

```bash
npm test
npm run build
```

The Node test suite covers API, password hashing, sessions, origin checks, admin permissions, demo checkout calculations, order ownership, PostgreSQL migrations and constraints, verified payment matching and protected entitlements. By default, database tests use PGlite in memory. For the full API integration test on PostgreSQL, set TEST_DATABASE_URL to a disposable database with schema creation privileges and run npm test. The test creates and drops its own randomly named schema, applies the migration twice, and uses temporary private files and simulated provider responses. Never use a production database for tests.

Optional browser QA:

```bash
python -m pip install playwright
python -m playwright install chromium
npm run build
python qa/browser_test.py
```

Set `CHROMIUM_PATH` if you use a custom local Chromium binary. The browser script launches and stops its own demo server on port 5077 and generates screenshots in `qa/`. It tests desktop and mobile, including the full mock checkout flow and admin product management. It never makes a real payment.

## Important

This is an independently operated study resource store, not an official NIOS website. Resources should support independent learning. The sample products and prices are fictional examples, not actual offers.
