/* =========================================================
   MOONI — Online Payment Link Configuration
   Cash on Delivery is disabled. Online payment only.
   =========================================================
   HOW TO ACTIVATE LIVE PAYMENTS (takes ~1 minute):
   1. Create a free payment link on Ziina (https://ziina.com)
      or Stripe Payment Links (https://dashboard.stripe.com/payment-links).
   2. Paste your live URL into `paymentLinkUrl` below, e.g.:
        paymentLinkUrl: "https://pay.ziina.com/mooni",
      or:
        paymentLinkUrl: "https://buy.stripe.com/your_link_here",
   3. Save and push to GitHub — checkout will redirect customers
      straight to your secure payment link automatically.
   ========================================================= */

window.MOONI_PAYMENT = {
  // Primary hosted payment link URL (Ziina, Stripe Payment Link, Telr, or PayTabs)
  paymentLinkUrl: "",

  // Optional pack-quantity-specific payment links (e.g. fixed-price Stripe links for 1, 2, 3 packs)
  // Falls back to `paymentLinkUrl` when no exact pack-count match is set.
  bundleLinks: {
    // 1: "https://buy.stripe.com/...",
    // 3: "https://buy.stripe.com/..."
  },

  // Append order metadata query params when supported (Stripe client_reference_id & prefilled_email)
  appendOrderRef: true,

  // Store contact fallback shown on order confirmation
  instagramHandle: "@mooni.ae",
  instagramUrl: "https://www.instagram.com/mooni.ae",

  resolvePaymentUrl: function (order) {
    var base = "";
    if (order && order.totalPacks && this.bundleLinks && this.bundleLinks[order.totalPacks]) {
      base = String(this.bundleLinks[order.totalPacks]).trim();
    }
    if (!base && this.paymentLinkUrl) {
      base = String(this.paymentLinkUrl).trim();
    }
    if (!base || !/^https?:\/\//i.test(base)) {
      return "";
    }
    if (!this.appendOrderRef || !order) {
      return base;
    }
    try {
      var u = new URL(base);
      if (u.hostname.indexOf("stripe.com") !== -1) {
        if (order.ref) u.searchParams.set("client_reference_id", order.ref);
        if (order.customer && order.customer.email) {
          u.searchParams.set("prefilled_email", order.customer.email);
        }
      } else if (order.ref) {
        u.searchParams.set("ref", order.ref);
      }
      return u.toString();
    } catch (e) {
      return base;
    }
  }
};
