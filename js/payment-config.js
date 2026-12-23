/* =========================================================
   MOONI — Online Payment Link, Invoice & Order Email Config
   Cash on Delivery is disabled. Online payment only.
   =========================================================
   ACTIVE ORDER & INVOICE EMAIL: mooni.hygine@gmail.com
   STRIPE INVOICE PDF: Enabled on both MOONI Payment Links!
   ========================================================= */

window.MOONI_PAYMENT = {
  // MOONI inbox receiving all checkout invoices, payment confirmations & contact messages
  orderEmail: "mooni.hygine@gmail.com",
  emailEndpoint: "https://formsubmit.co/ajax/mooni.hygine@gmail.com",

  // 1-2 Packs + AED 25.00 UAE Delivery Payment Link (starts at AED 59.99 — PDF invoice enabled)
  paymentLinkUrl: "https://buy.stripe.com/test_28E7sKcqx62ReereYW3Je02",

  // 3+ Packs Free UAE Delivery Bundle Payment Link (starts at AED 104.97 — PDF invoice enabled)
  freeDeliveryBundleUrl: "https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01",

  // Exact pack-quantity links (1 pack = AED 59.99, 2 packs = AED 94.98, 3+ packs = AED 104.97+ FREE)
  bundleLinks: {
    1: "https://buy.stripe.com/test_28E7sKcqx62ReereYW3Je02",
    2: "https://buy.stripe.com/test_9B67sKduB9f3b2f6sq3Je03",
    3: "https://buy.stripe.com/test_cNicN4629dvj8U75om3Je01"
  },

  // Appends Stripe client_reference_id (MOONI order ref) & prefilled_email
  appendOrderRef: true,

  // Store contact info
  instagramHandle: "@mooni.ae",
  instagramUrl: "https://www.instagram.com/mooni.ae",

  formatUaeDateTime: function (iso) {
    try {
      var d = iso ? new Date(iso) : new Date();
      return d.toLocaleString("en-AE", {
        timeZone: "Asia/Dubai",
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }) + " (UAE Time)";
    } catch (e) {
      return iso || new Date().toISOString();
    }
  },

  buildInvoiceNumber: function (order) {
    var ref = (order && order.ref) || ("MOONI-" + Date.now());
    return "INV-" + ref;
  },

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

  sendOrderEmail: function (order, stage, extra) {
    if (!order) return Promise.resolve({ ok: false, skipped: true });
    var isPaid = stage === "payment_confirmed";
    var invoiceNo = this.buildInvoiceNumber(order);
    var stripeSessionId = (extra && extra.stripeSessionId) || order.stripeSessionId || "";
    var itemsBreakdown = (order.items || [])
      .map(function (it, idx) {
        var nm = it.name && it.name.en ? it.name.en : it.id;
        var unit = Number(it.unitPrice || 34.99).toFixed(2);
        var line = Number(it.lineTotal || 0).toFixed(2);
        return (idx + 1) + ") " + nm + " [Size " + (it.size || "") + ", 7 pants/pack] — Qty: " + it.qty + " x AED " + unit + " = AED " + line;
      })
      .join("\n");
    var subtotalNum = Number(order.subtotal || 0);
    var shippingNum = order.isFreeDelivery ? 0 : (typeof order.shippingCost === "number" ? order.shippingCost : 25);
    var grandTotalNum = typeof order.grandTotal === "number" ? order.grandTotal : (subtotalNum + shippingNum);
    var subtotalStr = "AED " + subtotalNum.toFixed(2);
    var shippingStr = order.isFreeDelivery ? "FREE UAE Delivery (3+ packs)" : "AED " + shippingNum.toFixed(2) + " (All UAE)";
    var grandTotalStr = "AED " + grandTotalNum.toFixed(2);
    var customer = order.customer || {};
    var subject = isPaid
      ? "MOONI PAID INVOICE " + invoiceNo + " — READY TO PREPARE (" + grandTotalStr + ")"
      : "MOONI ORDER INVOICE " + invoiceNo + " — Pending Payment (" + grandTotalStr + ")";

    return this.sendEmail({
      _subject: subject,
      _replyto: customer.email || "",
      "Invoice Number": invoiceNo,
      "Order Reference": order.ref || "",
      "Invoice Date": this.formatUaeDateTime(order.createdAt),
      "Payment Status": isPaid
        ? "PAID ONLINE (Stripe Confirmed) — READY TO PREPARE & PACK"
        : "CHECKOUT SUBMITTED — Waiting for Stripe Payment Confirmation",
      "Stripe Checkout Session ID": stripeSessionId || "Pending Stripe completion",
      "Stripe Invoices Dashboard": "https://dashboard.stripe.com/invoices",
      "Packing List (Line Items)": itemsBreakdown,
      "Total Packs to Pack": String(order.totalPacks || 0),
      "Subtotal": subtotalStr,
      "UAE Delivery Fee": shippingStr,
      "VAT / Tax": "AED 0.00",
      "Grand Total": grandTotalStr,
      "Return Policy": "No Returns (All sales final for hygiene safety)",
      "Payment Method": "Online Payment Only (Stripe Payment Link — No COD)",
      "Customer Full Name": customer.name || "",
      "Customer Phone (UAE)": customer.phone || "",
      "Customer Email": customer.email || "",
      "Shipping Emirate / City": customer.emirate || "",
      "Shipping Street Address": customer.address || "",
      "Shipping Country": customer.country || "United Arab Emirates",
      "Delivery Instructions": customer.instructions || "None"
    });
  },

  openPrintableInvoice: function (order, isPaid) {
    if (!order) return;
    var invoiceNo = this.buildInvoiceNumber(order);
    var dateStr = this.formatUaeDateTime(order.createdAt);
    var customer = order.customer || {};
    var rows = (order.items || [])
      .map(function (it) {
        var nm = it.name && it.name.en ? it.name.en : it.id;
        return "<tr><td>" + nm + " (" + (it.size || "") + ", 7 pants)</td><td>" + it.qty + "</td><td>AED " + Number(it.unitPrice || 34.99).toFixed(2) + "</td><td>AED " + Number(it.lineTotal || 0).toFixed(2) + "</td></tr>";
      })
      .join("");
    var subtotalNum = Number(order.subtotal || 0);
    var shippingNum = order.isFreeDelivery ? 0 : (typeof order.shippingCost === "number" ? order.shippingCost : 25);
    var grandTotalNum = typeof order.grandTotal === "number" ? order.grandTotal : (subtotalNum + shippingNum);
    var subtotalStr = "AED " + subtotalNum.toFixed(2);
    var shippingStr = order.isFreeDelivery ? "FREE (3+ packs)" : "AED " + shippingNum.toFixed(2) + " (All UAE)";
    var totalStr = "AED " + grandTotalNum.toFixed(2);
    var w = window.open("", "_blank", "width=800,height=900");
    if (!w) return;
    w.document.write(
      "<!doctype html><html><head><meta charset='utf-8'><title>Invoice " + invoiceNo + " | MOONI</title>" +
      "<style>body{font-family:Segoe UI,Arial,sans-serif;color:#2b1b3d;padding:32px;max-width:740px;margin:0 auto}h1{margin:0;color:#3d2459}.top{display:flex;justify-content:space-between;border-bottom:2px solid #e6dcf2;padding-bottom:16px;margin-bottom:20px}.badge{display:inline-block;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:700;background:" + (isPaid ? "#e6f6ec;color:#15693b" : "#f3ecfb;color:#4e2c76") + "}table{width:100%;border-collapse:collapse;margin:18px 0}th,td{border-bottom:1px solid #e6dcf2;padding:10px;text-align:left;font-size:14px}th{background:#faf7fd}.totals{text-align:right;font-size:15px;margin-top:12px}.box{background:#faf7fd;border:1px solid #e6dcf2;border-radius:8px;padding:14px;font-size:14px;line-height:1.6}@media print{.no-print{display:none}}</style></head><body>" +
      "<div class='top'><div><h1>MOONI | موني</h1><div style='font-size:13px;color:#666'>Mooni FZC LLC · SPCFZ License 4426747.01 · Sharjah, UAE<br>mooni.hygine@gmail.com · WhatsApp: +971 54 476 2353 · @mooni.ae</div></div>" +
      "<div style='text-align:right'><strong>INVOICE #" + invoiceNo + "</strong><div style='font-size:13px;color:#666'>" + dateStr + "</div><div style='margin-top:6px'><span class='badge'>" + (isPaid ? "PAID ONLINE" : "PENDING PAYMENT") + "</span></div></div></div>" +
      "<div class='box'><strong>Ship To / Customer Details:</strong><br>" +
      (customer.name || "") + "<br>" +
      (customer.address || "") + ", " + (customer.emirate || "") + ", " + (customer.country || "UAE") + "<br>" +
      "Phone: " + (customer.phone || "") + " · Email: " + (customer.email || "") +
      (customer.instructions ? "<br>Instructions: " + customer.instructions : "") +
      (order.stripeSessionId ? "<br>Stripe Session: " + order.stripeSessionId : "") +
      "</div>" +
      "<table><thead><tr><th>Product</th><th>Qty</th><th>Unit Price</th><th>Line Total</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      "<div class='totals'><div>Subtotal: " + subtotalStr + "</div><div>UAE Delivery: " + shippingStr + "</div><div style='font-size:18px;font-weight:700;margin-top:6px'>Grand Total: " + totalStr + "</div></div>" +
      "<p style='margin-top:28px;font-size:12px;color:#777'>Payment Method: Online Payment Only (Stripe — Cash on Delivery disabled). Return Policy: No returns — all sales are final for personal hygiene safety. Thank you for shopping with MOONI.</p>" +
      "<button class='no-print' onclick='window.print()' style='margin-top:16px;padding:10px 18px;background:#3d2459;color:#fff;border:0;border-radius:8px;cursor:pointer'>Print / Save as PDF</button>" +
      "</body></html>"
    );
    w.document.close();
  }
};
