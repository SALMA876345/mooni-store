# MOONI | موني — Stripe Payment Links Setup

**Cash on Delivery is completely removed.** MOONI checkout is now live with your connected **Stripe Payment Links** (`js/payment-config.js`).

---

## Active Stripe Payment Links (Sandbox / Test Mode)
- **Product:** `MOONI Disposable Period Panty (7 Pants)` (`prod_VrY7OneqEwSScx`)
- **Price:** `AED 34.99` per pack (`price_1Upp1UBlpvbBGMU81QpbMTWg`, flat — no VAT yet)
- **Standard Adjustable Link (1–20 packs):** https://buy.stripe.com/test_00wdR876d3UJ7Q3dUS3Je00
- **3+ Packs Free Delivery Bundle Link (starts at AED 104.97):** https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01
- **Post-Payment Redirect:** `https://salma876345.github.io/mooni-store/checkout.html?paid=1`
- **Features Enabled:** UAE shipping address (`AE`), phone number collection, promo codes, and Size selector (`M–L`, `L–XL`, `Mix M–L & L–XL`).

---

## Switching to Live Mode (Real UAE Payouts)
1. In your Stripe Dashboard, click **Switch to live account** and complete business & UAE bank payout verification.
2. Create the live product (**AED 34.99 / pack**) and Payment Link(s) (`https://buy.stripe.com/...` without `test_`).
3. Replace the URLs in `js/payment-config.js` and push to GitHub:
   ```powershell
   git add js/payment-config.js
   git commit -m "chore: switch MOONI Stripe Payment Links to live mode"
   git push origin main
   ```
GitHub Pages automatically updates **https://salma876345.github.io/mooni-store/** within ~1 minute.
