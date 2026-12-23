# MOONI | موني — Payment Link Setup Guide

**Cash on Delivery has been completely removed.** Checkout now accepts **Online Payment Only** and is pre-wired to a single configuration file: `js/payment-config.js`.

---

## Option A (Fastest in the UAE): Ziina Payment Link (~2 minutes)
1. Download the **Ziina** app (iOS / Android) or sign up at https://ziina.com with your Emirates ID / UAE bank account.
2. Create a **Payment Link** for your store (supports Visa, Mastercard, and Apple Pay in AED).
3. Copy your link (e.g., `https://pay.ziina.com/mooni`).
4. Open `js/payment-config.js` and paste it into `paymentLinkUrl`:
   ```js
   paymentLinkUrl: "https://pay.ziina.com/mooni",
   ```

## Option B: Stripe Payment Links (UAE Supported)
1. Create a free Stripe account at https://dashboard.stripe.com (UAE supported).
2. Go to **Payment Links → New**, add **MOONI (AED 34.99 / pack)** or bundle options, and create your link (`https://buy.stripe.com/...`).
3. Paste the URL into `js/payment-config.js`:
   - Single link: set `paymentLinkUrl: "https://buy.stripe.com/..."`
   - Optional pack-count links (e.g. 1 pack, 3 packs): set `bundleLinks: { 1: "...", 3: "..." }`.
   - MOONI automatically appends `client_reference_id` (order number) and `prefilled_email` to Stripe Payment Links!

---

## Push Your Payment Link Live
After pasting your URL in `js/payment-config.js`:
```powershell
git add js/payment-config.js
git commit -m "chore: activate live MOONI online payment link"
git push origin main
```
GitHub Pages automatically updates your public website within ~1 minute.
