/* =========================================================
   MOONI — Product & Pricing data
   Central place to edit product info and bundle rules.
   ========================================================= */

const MOONI_PRICING = {
  currency: "AED",
  unitPrice: 34.99,
  defaultQty: 3,
  freeDeliveryMinQty: 3,
  shippingFee: 25,
  formatPrice: function (amount, lang) {
    const val = Number(amount || 0).toFixed(2);
    return lang === "ar" ? val + " درهم" : "AED " + val;
  }
};

const MOONI_PRODUCTS = [
  {
    id: "ml",
    size: "M–L",
    name: { en: "MOONI M–L", ar: "موني M–L" },
    shortDesc: {
      en: "Disposable period panty with 360° coverage for worry-free overnight comfort. Pack of 7 pants.",
      ar: "سروال حيض للاستخدام الواحد بتغطية 360° لليالي خالية من القلق. عبوة من 7 قطع."
    },
    image: "images/mooni-box.jpg",
    hoverImage: "images/mooni-panty-fit.jpg",
    gallery: [
      { src: "images/mooni-box.jpg", alt: { en: "MOONI M–L Disposable Period Panty box (7 pants)", ar: "عبوة موني M–L سروال حيض للاستخدام الواحد (7 قطع)" } },
      { src: "images/mooni-panty-fit.jpg", alt: { en: "MOONI M–L disposable period panty — full 360° coverage view", ar: "سروال موني M–L — عرض التغطية الكاملة 360°" } },
      { src: "images/mooni-panty-stretch.jpg", alt: { en: "MOONI M–L soft stretchy elastic waistband", ar: "حزام خصر موني M–L المرن والناعم" } }
    ],
    price: 34.99,
    priceLabel: "AED 34.99",
    pack: { en: "7 disposable period pants", ar: "7 قطع" },
    benefits: {
      en: ["360° Coverage", "Overnight No Leaks", "Great for Postpartum", "Ultra-soft & Stretchy"],
      ar: ["تغطية 360°", "حماية ليلية بلا تسرب", "مثالية لفترة النفاس", "فائق النعومة والمرونة"]
    }
  },
  {
    id: "lxl",
    size: "L–XL",
    name: { en: "MOONI L–XL", ar: "موني L–XL" },
    shortDesc: {
      en: "Disposable period panty with 360° coverage for worry-free overnight comfort. Pack of 7 pants.",
      ar: "سروال حيض للاستخدام الواحد بتغطية 360° لليالي خالية من القلق. عبوة من 7 قطع."
    },
    image: "images/mooni-box.jpg",
    hoverImage: "images/mooni-panty-stretch.jpg",
    gallery: [
      { src: "images/mooni-box.jpg", alt: { en: "MOONI L–XL Disposable Period Panty box (7 pants)", ar: "عبوة موني L–XL سروال حيض للاستخدام الواحد (7 قطع)" } },
      { src: "images/mooni-panty-stretch.jpg", alt: { en: "MOONI L–XL soft stretchy elastic waistband", ar: "حزام خصر موني L–XL المرن والناعم" } },
      { src: "images/mooni-panty-fit.jpg", alt: { en: "MOONI L–XL disposable period panty — full 360° coverage view", ar: "سروال موني L–XL — عرض التغطية الكاملة 360°" } }
    ],
    price: 34.99,
    priceLabel: "AED 34.99",
    pack: { en: "7 disposable period pants", ar: "7 قطع" },
    benefits: {
      en: ["360° Coverage", "Overnight No Leaks", "Great for Postpartum", "Ultra-soft & Stretchy"],
      ar: ["تغطية 360°", "حماية ليلية بلا تسرب", "مثالية لفترة النفاس", "فائق النعومة والمرونة"]
    }
  }
];

window.MOONI_PRICING = MOONI_PRICING;
window.MOONI_PRODUCTS = MOONI_PRODUCTS;
