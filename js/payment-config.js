/* =========================================================
   MOONI — Online Payment Link & Order Email Configuration
   Cash on Delivery is disabled. Online payment only.
   =========================================================
   ACTIVE ORDER EMAIL: mooni.hygine@gmail.com
   (First submission sends a 1-click FormSubmit activation email
    to mooni.hygine@gmail.com; click Activate once and all future
    orders & contact messages arrive automatically.)

   ACTIVE STRIPE MODE: Sandbox / Test Mode (safe for testing!)
   - Standard (1-20 packs, AED 34.99/pack):
       https://buy.stripe.com/test_00wdR876d3UJ7Q3dUS3Je00
   - 3+ Packs Free Delivery Bundle (starts at AED 104.97):
       https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01
   ========================================================= */

window.MOONI_PAYMENT = {
  // MOONI inbox receiving all checkout orders, payment confirmations & contact messages
  orderEmail: "mooni.hygine@gmail.com",
  emailEndpoint: "https://formsubmit.co/ajax/mooni.hygine@gmail.com",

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
  },

  sendEmail: function (payload) {
    if (!this.emailEndpoint) {
      return Promise.resolve({ ok: false, skipped: true });
    }
    var body = Object.assign(
      {
        _template: "table",
        _captcha: "false"
      },
      payload || {}
    );
    return fetch(this.emailEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(body),
      keepalive: true
    })
      .then(function (resp) {
        return resp
          .json()
          .catch(function () { return {}; })
          .then(function (data) {
            return { ok: resp.ok, status: resp.status, data: data };
          });
      })
      .catch(function (err) {
        return { ok: false, error: String(err) };
      });
  },

  sendOrderEmail: function (order, stage) {
    if (!order) return Promise.resolve({ ok: false, skipped: true });
    var isPaid = stage === "payment_confirmed";
    var itemsSummary = (order.items || [])
      .map(function (it) {
        var nm = it.name && it.name.en ? it.name.en : it.id;
        return nm + " x" + it.qty + " (AED " + Number(it.lineTotal || 0).toFixed(2) + ")";
      })
      .join(" | ");
    var totalStr = "AED " + Number(order.subtotal || 0).toFixed(2);
    var customer = order.customer || {};
    var subject = isPaid
      ? "MOONI PAID Order Confirmed — " + order.ref + " (" + totalStr + ")"
      : "MOONI New Order — " + order.ref + " (" + totalStr + ")";

    return this.sendEmail({
      _subject: subject,
      _replyto: customer.email || "",
      "Order Reference": order.ref || "",
      "Order Status": isPaid
        ? "Payment Confirmed (Returned from Stripe Checkout)"
        : "Checkout Submitted — Redirected to Online Payment Link",
      "Items Ordered": itemsSummary,
      "Total Packs": String(order.totalPacks || 0),
      "Total Amount": totalStr,
      "Delivery Tier": order.isFreeDelivery ? "FREE UAE Delivery (3+ packs)" : "Standard UAE Delivery",
      "Payment Method": "Online Payment Only (Stripe Payment Link)",
      "Customer Name": customer.name || "",
      "Customer Email": customer.email || "",
      "Customer Phone": customer.phone || "",
      "Emirate / City": customer.emirate || "",
      "Delivery Address": customer.address || "",
      "Country": customer.country || "United Arab Emirates",
      "Delivery Instructions": customer.instructions || "None",
      "Submitted At": order.createdAt || new Date().toISOString()
    });
  }
};
