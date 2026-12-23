/* =========================================================
   MOONI — Online Payment Link Configuration (Stripe Connected)
   Cash on Delivery is disabled. Online payment only.
   =========================================================
   CURRENT MODE: Stripe Sandbox / Test Mode (safe for testing!)
   - Standard (1-20 packs, AED 34.99/pack):
       https://buy.stripe.com/test_00wdR876d3UJ7Q3dUS3Je00
   - 3+ Packs Free Delivery Bundle (starts at AED 104.97):
       https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01

   WHEN READY FOR REAL CUSTOMER PAYMENTS:
   Switch to Live Mode in Stripe Dashboard, activate your UAE
   business/bank payout details, create live Payment Links,
   replace the two URLs below, and push to GitHub.
   ========================================================= */

window.MOONI_PAYMENT = {
  // Primary Stripe Payment Link (1-20 packs, AED 34.99 / pack)
  paymentLinkUrl: "https://buy.stripe.com/test_00wdR876d3UJ7Q3dUS3Je00",

  // 3+ Packs Free Delivery Bundle Payment Link (pre-filled qty = 3, AED 104.97)
  freeDeliveryBundleUrl: "https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01",

  // Optional exact pack-quantity overrides
  bundleLinks: {
    3: "https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01"
  },

  // Appends Stripe client_reference_id (MOONI order ref) & prefilled_email
  appendOrderRef: true,

  // Store contact info
  instagramHandle: "@mooni.ae",
  instagramUrl: "https://www.instagram.com/mooni.ae",

  resolvePaymentUrl: function (order) {
    var base = "";
    if (order && order.totalPacks && this.bundleLinks && this.bundleLinks[order.totalPacks]) {
      base = String(this.bundleLinks[order.totalPacks]).trim();
    }
    if (!base && order && order.totalPacks >= 3 && this.freeDeliveryBundleUrl) {
      base = String(this.freeDeliveryBundleUrl).trim();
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
