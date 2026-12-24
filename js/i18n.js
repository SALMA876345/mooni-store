/* =========================================================
   MOONI — i18n / RTL engine
   Usage: elements with data-i18n="key.path" get textContent replaced.
   Elements with data-i18n-attr="placeholder:key.path|aria-label:other.key"
   get the named attribute replaced instead of textContent.
   ========================================================= */

const MOONI_I18N = {
  en: {
    meta: { title: "MOONI | Premium Feminine Care" },
    announcement: "AED 34.99 per pack · Buy 3+ packs & get FREE delivery",
    nav: {
      home: "Home", shop: "Shop", why: "Why MOONI", story: "Our Story",
      faq: "FAQ", contact: "Contact", account: "Account", cart: "Cart",
      menu: "Menu", close: "Close"
    },
    hero: {
      eyebrow: "MOONI · موني",
      headline: "Comfort that feels like moonlight.",
      lede: "Rooted in love for 'Mooni' & attuned to the cycles of the moon. Comfortable, secure 360° protection for heavy flow days, overnight sleep & postpartum recovery.",
      ctaPrimary: "Shop MOONI",
      ctaSecondary: "Discover MOONI",
      imgLabel: "MOONI Disposable Period Panty"
    },
    intro: {
      eyebrow: "Why MOONI?",
      heading: "Rooted in love for 'Mooni'. Because your comfort comes first.",
      body: "Mooni is named after the moon — echoing the rhythm of the monthly period — and after Eman, a girl with Down syndrome whose nickname is Mooni. Her name is part of ours, and so is our care for every woman and special-needs user."
    },
    products: {
      eyebrow: "Shop MOONI",
      heading: "Two sizes. One standard of comfort.",
      body: "Every MOONI pack is designed with the same premium care, in the size that fits you best.",
      name1: "MOONI M–L", name2: "MOONI L–XL",
      desc: "Disposable period panty with 360° coverage for worry-free overnight comfort. Pack of 7 pants.",
      size: "Size", pack: "Pack size", packVal: "7 disposable period pants",
      benefit1: "360° Coverage", benefit2: "Overnight No Leaks", benefit3: "Great for Postpartum", benefit4: "Ultra-soft & Stretchy",
      price: "AED 34.99",
      perPack: "/ pack",
      bundleTag: "3+ Packs · Free Delivery",
      addThree: "Add 3 Packs",
      cta: "Shop Now"
    },
    why: {
      eyebrow: "Comfort Features",
      heading: "Thoughtfully designed for every day & postpartum",
      comfortT: "High Absorbency", comfortD: "Ultra-absorbent core designed for heavy flow days, overnight sleep, and postpartum recovery.",
      protectionT: "Elastic Waistband & 360° Fit", protectionD: "Snug elastic waistband holds firmly in place for secure, leak-free protection day and night.",
      softnessT: "Soft Non-Woven & Breathable", softnessD: "Gentle, hypoallergenic non-woven fabric keeps sensitive skin dry and comfortable all day.",
      womenT: "Disposable & Easy Cleanup", womenD: "Wear like regular underwear, tear sides to remove and dispose — no washing required.",
      f1T: "High Absorbency", f1D: "Comfortable protection during heavy flow days and overnight.",
      f2T: "Soft Non-Woven", f2D: "Gentle, hypoallergenic contact for sensitive skin.",
      f3T: "Disposable", f3D: "Tear sides to remove — easy cleanup, no washing required.",
      f4T: "Breathable", f4D: "Keeps you fresh, dry, and comfortable day and night.",
      f5T: "Elastic Waistband", f5D: "Snug 360° fit that moves with you securely.",
      f6T: "Great for Postpartum", f6D: "Gentle, high-absorbency 360° protection crafted for comfort during postpartum recovery."
    },
    howTo: {
      eyebrow: "How to Use",
      heading: "Simple, secure & easy to dispose",
      s1T: "Put on", s1D: "Wear like regular underwear — the elastic waistband gives a snug, secure fit.",
      s2T: "Stay comfortable", s2D: "Adjust for a comfortable fit. Soft, breathable material keeps you dry — change every 4 to 6 hours.",
      s3T: "Tear sides & dispose", s3D: "Simply tear the sides to remove and dispose. Easy cleanup, no washing required."
    },
    specialNeeds: {
      eyebrow: "Inclusive Care",
      heading: "Made for special-needs comfort",
      body: "Inspired by Eman ('Mooni'), every detail is thoughtfully designed to bring dignity, comfort, and ease to special-needs wearers and caregivers.",
      c1T: "Stable with movement", c1D: "Stays in place as the wearer moves, so it does not shift.",
      c2T: "Secure, snug fit", c2D: "The elastic waistband holds it firmly and comfortably in place.",
      c3T: "Skin-friendly", c3D: "Soft, breathable non-woven fabric for gentle contact on sensitive skin.",
      c4T: "Easier care", c4D: "Disposable: quick cleanup with tear-away sides, no washing for caregivers."
    },
    quality: {
      eyebrow: "Certified Safety",
      heading: "Quality you can trust",
      manufacturer: "Manufactured by Foshan Yurun Sanitary Article Co., Ltd.",
      iso9001: "Quality management system",
      iso14001: "Environmental management",
      ce: "Technical inspection, EN ISO 12625-8",
      fda: "U.S. facility registration",
      sgs: "Safety & material standards"
    },
    size: {
      eyebrow: "Size Guide",
      heading: "Choose your size by weight",
      body: "Two comfortable sizes, both with 7 pants per pack, high absorbency, and a soft elastic waistband.",
      mlWeight: "Under 60 kg (ideal for 55 kg & under)",
      lxlWeight: "55 kg to 80 kg (recommended for 60 kg+)",
      bullet1: "High absorbency · 360° leak protection",
      bullet2: "Elastic waistband for a snug fit",
      bullet3: "Soft, breathable & disposable (7 pants/pack)",
      cta: "Shop Your Size"
    },
    story: {
      eyebrow: "About Us · Why MOONI?",
      heading: "The Story Behind MOONI",
      body: "Named after the moon — whose phases echo the rhythm of the monthly period — and after Eman, a girl with Down syndrome affectionately called Mooni. Her name is part of ours, and so is our commitment to comfort, freedom, and care for special-needs users.",
      moonT: "Named after the moon",
      moonB: "The phases of the moon echo the rhythm of the monthly period. The moon is our name and our symbol.",
      emanT: "Named after Eman",
      emanB: "Mooni is also the nickname of Eman, a girl with Down syndrome. Her name is part of ours, and so is our care for special-needs users.",
      cta: "Read Our Story",
      imgLabel: "MOONI Disposable Period Panty"
    },
    lifestyle: {
      imgLabel: "Lifestyle photography reserved for confidence, comfort & self-care — placeholder",
      fitTitle: "360° Worry-Free Coverage",
      fitDesc: "Soft, breathable all-around protection designed for peaceful, leak-free nights.",
      stretchTitle: "Gentle Elastic Stretch",
      stretchDesc: "Moves comfortably with your body in both M–L and L–XL sizes without digging in."
    },
    reviews: {
      eyebrow: "Customer Love",
      heading: "What MOONI customers are saying",
      quote: "Customer review will appear here.",
      name: "Customer Name",
      placeholderNote: "Placeholder reviews shown during development — no live reviews yet."
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Frequently Asked Questions",
      q1: "When should I use MOONI period panties?", a1: "They are specially designed for your first heavy flow days of your period, overnight protection, or postpartum recovery. Change every 4 to 6 hours to stay fresh and dry.",
      q2: "Are MOONI panties safe for sensitive skin?", a2: "Absolutely! They are designed with ultra-soft, breathable, non-woven, and hypoallergenic materials to keep sensitive skin safe and comfortable.",
      q3: "How do I choose my MOONI size?", a3: "MOONI comes in two sizes: M–L for ladies under 60 kg (ideal for 55 kg and under), and L–XL for 55 kg to 80 kg (recommended for 60 kg+).",
      q4: "How do I wear and dispose of MOONI?", a4: "Put it on like regular underwear and adjust for a snug, comfortable fit. When finished, simply tear the sides to remove and dispose — no washing required.",
      q5: "Is MOONI suitable for special-needs users?", a5: "Yes! Named after Eman (a girl with Down syndrome), MOONI is made for special-needs comfort: it stays stable with movement, fits securely, feels gentle on skin, and offers quick disposable care with no washing for caregivers.",
      q6: "How many pants are in each pack & what is the price?", a6: "Each MOONI pack contains 7 disposable period pants for AED 34.99. Order 3 or more packs (AED 104.97 for 3) and enjoy FREE delivery — you can mix and match M–L and L–XL.",
      q7: "What quality certifications does MOONI have?", a7: "MOONI is manufactured by Foshan Yurun Sanitary Article Co., Ltd. and holds ISO 9001:2015, ISO 14001, CE (EN ISO 12625-8), FDA U.S. facility registration, SGS, and MSDS certifications.",
      q8: "Can MOONI be used both day and night?", a8: "Yes! With 360° leak protection, an ultra-absorbent core, and breathable non-woven fabric, MOONI keeps you comfortable and worry-free both day and night.",
      more: "Have another question? Reach out to us anytime on Instagram @mooni.ae or via our Contact page."
    },
    newsletter: {
      heading: "Stay in the MOONI circle",
      body: "Receive product updates, offers, and MOONI news.",
      placeholder: "Your email address",
      cta: "Join MOONI",
      note: "By subscribing you agree to receive marketing emails from MOONI."
    },
    footer: {
      about: "Premium feminine care designed for comfort, confidence, and everyday softness.",
      shopH: "Shop", shop: "Shop", story: "Our Story", why: "Why MOONI", faq: "FAQ",
      helpH: "Help", contact: "Contact Us", shipping: "Shipping Policy", returns: "Return & Refund Policy",
      legalH: "Legal", privacy: "Privacy Policy", terms: "Terms & Conditions", cookies: "Cookie Policy",
      newsletterH: "Newsletter", placeholder: "Email address", cta: "Join",
      copyright: "© MOONI. All rights reserved."
    },

    /* ---------- Why MOONI (dedicated page) ---------- */
    whyPage: {
      eyebrow: "Why MOONI",
      heading: "Five features, one comfortable panty",
      intro: "MOONI disposable period panties are made for comfortable, worry-free protection during your period, postpartum recovery, and special-needs care — soft on skin, quick to absorb, and easy to dispose of.",
      comfortD: "Ultra-absorbent core built for heavy flow days, overnight peace of mind, and postpartum recovery.",
      protectionD: "360° leak protection with a snug elastic waistband that stays in place as you move — day and night.",
      softnessD: "Ultra-soft, breathable, hypoallergenic non-woven material designed to keep sensitive skin safe and dry.",
      womenD: "Wear like regular underwear and tear the sides to remove and dispose — zero washing, easier for everyday life and caregivers.",
      note: "Manufactured by Foshan Yurun Sanitary Article Co., Ltd. · Certified ISO 9001:2015, ISO 14001, CE (EN ISO 12625-8), FDA facility registration, SGS & MSDS."
    },

    /* ---------- Shop ---------- */
    shopPage: {
      eyebrow: "Shop MOONI",
      heading: "Shop MOONI",
      body: "MOONI currently offers two sizes, both designed to the same premium standard of comfort."
    },

    /* ---------- Product detail ---------- */
    product: {
      galleryLabel: "Product photo — placeholder",
      quantity: "Quantity",
      addToCart: "Add to Cart",
      buyNow: "Buy Now",
      added: "Added to cart",
      tabDescription: "Description",
      tabBenefits: "Key Benefits",
      tabDetails: "Product Details",
      tabSize: "Size Information",
      tabMaterials: "Materials",
      tabHowTo: "How to Use",
      tabCare: "Care & Storage",
      tabDelivery: "Delivery",
      tabReturns: "Returns",
      tabFaq: "FAQ",
      descBody: "MOONI Disposable Period Panty provides reliable 360° protection with a soft, breathable feel. Specially designed for heavy flow days, overnight sleep, postpartum recovery, and special-needs comfort.",
      detailsBody: "7 disposable period pants per pack · 360° leak protection · Ultra-absorbent core · Day and night use · Tear-away sides for effortless disposal · AED 34.99 per pack.",
      sizeBody: "M–L: For ladies under 60 kg (ideal for 55 kg and under). L–XL: For 55 kg to 80 kg (recommended for 60 kg+). Both sizes feature an elastic waistband for a snug, secure fit.",
      materialsBody: "Ultra-soft, breathable, hypoallergenic non-woven fabric with a high-absorbency core — gentle on sensitive skin. Manufactured by Foshan Yurun Sanitary Article Co., Ltd. (ISO 9001:2015, ISO 14001, CE EN ISO 12625-8, FDA U.S. facility registration, SGS, MSDS).",
      howToBody: "1. Wear like regular underwear — the elastic waistband gives a snug, secure fit. 2. Adjust for comfort; change every 4 to 6 hours to stay fresh and dry. 3. Tear the sides to remove and dispose — no washing required.",
      careBody: "Store in a cool, dry place away from direct sunlight. Single-use disposable — do not flush; wrap and dispose of in a waste bin.",
      deliveryBody: "AED 25.00 flat delivery across all UAE emirates for 1–2 packs. Enjoy FREE UAE delivery when you order 3 or more packs (AED 104.97 for 3 packs — mix & match M–L and L–XL).",
      returnsBody: "For personal hygiene and health safety, all MOONI sales are final with no returns or exchanges. See our ",
      returnsLink: "Return & Refund Policy",
      relatedHeading: "You may also like",
      backToShop: "Back to Shop"
    },

    /* ---------- Cart ---------- */
    cartPage: {
      eyebrow: "Your Bag",
      heading: "Shopping Cart",
      emptyTitle: "Your cart is empty",
      emptyBody: "Looks like you haven't added anything yet.",
      emptyCta: "Continue Shopping",
      subtotal: "Subtotal",
      delivery: "Delivery",
      freeDelivery: "FREE",
      standardDelivery: "AED 25.00 (All UAE)",
      total: "Total",
      shippingNote: "AED 25 delivery across all UAE · FREE delivery on 3 or more packs (mix & match M–L and L–XL).",
      checkout: "Checkout",
      continueShopping: "Continue Shopping",
      size: "Size"
    },

    /* ---------- Checkout ---------- */
    checkoutPage: {
      eyebrow: "Checkout",
      heading: "Checkout",
      contactHeading: "Contact Information",
      name: "Full Name",
      email: "Email",
      phone: "Phone Number",
      deliveryHeading: "Delivery Address",
      address: "Delivery Address",
      emirate: "Emirate / City",
      country: "Country",
      instructions: "Delivery Instructions",
      instructionsOptional: "(optional)",
      paymentHeading: "Online Payment",
      paymentNote: "Online payment only — Cash on Delivery is not available.",
      payCard: "Credit / Debit Card & Apple Pay (Secure Payment Link)",
      payCardSub: "Visa · Mastercard · Apple Pay · Instant confirmation",
      summaryHeading: "Order Summary",
      promoPlaceholder: "Promo code",
      applyPromo: "Apply",
      subtotal: "Subtotal",
      shipping: "UAE Delivery",
      shippingTbd: "AED 25.00",
      total: "Total",
      noReturnNote: "For hygiene safety, all MOONI sales are final (no returns). Promo codes can be applied on Stripe Checkout.",
      placeOrder: "Proceed to Online Payment",
      placeOrderNote: "Secure hosted online payment link — Cash on Delivery is disabled.",
      successTitle: "Order summary ready for online payment",
      successBody: "Your order reference has been saved. Complete your payment using the link below."
    },

    /* ---------- Account ---------- */
    accountPage: {
      eyebrow: "Account",
      heading: "My Account",
      loginTab: "Sign In",
      registerTab: "Create Account",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      fullName: "Full Name",
      loginCta: "Sign In",
      registerCta: "Create Account",
      guestNote: "You don't need an account to shop — guest checkout is always available.",
      guestCta: "Checkout as Guest",
      navOrders: "Orders",
      navStatus: "Order Status",
      navAddresses: "Addresses",
      navProfile: "Profile",
      navLogout: "Logout",
      ordersEmpty: "No orders yet — your MOONI order history will appear here.",
      statusEmpty: "Order status tracking will appear here once you place an order.",
      addressesEmpty: "No saved addresses yet.",
      addAddress: "Add Address",
      profileNote: "Profile details will be editable here.",
      logoutNote: "This is a front-end demo — no real account exists yet."
    },

    /* ---------- Our Story ---------- */
    ourStoryPage: {
      eyebrow: "About Us · Why MOONI?",
      heading: "The Story Behind MOONI",
      intro: "Rooted in love for 'Mooni' & attuned to the cycles of the moon. Designed to bring you absolute comfort, freedom & peace of mind — because your comfort comes first.",
      whyT: "Named after Eman ('Mooni')", whyB: "Mooni is the affectionate nickname of Eman — she is a girl with Down syndrome. Her name is part of ours, and so is our heartfelt care for special-needs users and their caregivers — creating period protection that stays stable with movement, feels gentle on sensitive skin, and makes care effortless.",
      missionT: "Our Mission", missionB: "To provide comfortable, secure, hypoallergenic 360° period protection that supports every woman — from heavy flow days and overnight rest to postpartum recovery and special-needs comfort.",
      valuesT: "Brand Values",
      value1: "Comfort", value2: "Confidence", value3: "Inclusive Care", value4: "Certified Quality", value5: "Skin-Friendly", value6: "Peace of Mind",
      meaningT: "Named after the Moon", meaningB: "The phases of the moon echo the natural rhythm of the monthly period. The moon is both our name and our symbol — reminding every woman that her cycle deserves softness, calm, and dignity.",
      philosophyT: "Product Philosophy", philosophyB: "Five thoughtful features in one comfortable disposable panty: high absorbency, soft hypoallergenic non-woven fabric, all-day breathability, a snug 360° elastic waistband, and effortless tear-away disposal with zero washing.",
      visionT: "Quality You Can Trust", visionB: "Manufactured by Foshan Yurun Sanitary Article Co., Ltd. under international quality and safety standards — ISO 9001:2015, ISO 14001, CE (EN ISO 12625-8), FDA U.S. facility registration, SGS, and MSDS."
    },

    /* ---------- Contact ---------- */
    contactPage: {
      eyebrow: "Contact",
      heading: "Contact Us",
      body: "We'd love to hear from you. Fill out the form or reach us directly using the details below.",
      name: "Name",
      email: "Email",
      phone: "Phone",
      phoneOptional: "(optional)",
      orderNumber: "Order Number",
      orderNumberOptional: "(optional)",
      subject: "Subject",
      message: "Message",
      submit: "Send Message",
      successNote: "Thank you — your message has been sent to MOONI (mooni.hygine@gmail.com).",
      infoHeading: "Get in Touch",
      emailLabel: "Customer Service Email",
      emailValue: "mooni.hygine@gmail.com",
      whatsappLabel: "WhatsApp",
      whatsappValue: "+971 54 476 2353",
      instagramLabel: "Instagram",
      instagramValue: "@mooni.ae",
      businessLabel: "Business Information",
      businessValue: "Mooni FZC LLC — Sharjah Publishing City Free Zone, Sharjah, UAE · License No. 4426747.01"
    },

    /* ---------- FAQ (full page) ---------- */
    faqPage: {
      eyebrow: "FAQ",
      heading: "Frequently Asked Questions",
      body: "Find answers below. More questions will be added as MOONI grows."
    },

    /* ---------- Policies ---------- */
    policy: {
      updated: "Mooni FZC LLC (Sharjah Publishing City Free Zone, License No. 4426747.01) · Last updated December 2026",
      privacyTitle: "Privacy Policy",
      privacyBody: "Mooni FZC LLC collects only the contact and delivery information you provide at checkout (name, email, UAE phone number, and delivery address) to process, invoice, and ship your order across the UAE. All online payments are processed securely by Stripe — MOONI never sees or stores your card number. For privacy inquiries, contact mooni.hygine@gmail.com or WhatsApp +971 54 476 2353.",
      termsTitle: "Terms & Conditions",
      termsBody: "All orders placed on MOONI are operated by Mooni FZC LLC (Sharjah Publishing City Free Zone, UAE, License No. 4426747.01). Prices are listed in UAE Dirhams (AED). Payment is accepted via secure online payment only (Cash on Delivery is not available). By placing an order, you confirm that all personal hygiene product sales are final (no returns).",
      shippingTitle: "Shipping Policy",
      shippingBody: "MOONI delivers across all 7 Emirates of the United Arab Emirates. Delivery fee is a flat AED 25.00 across all the UAE for orders of 1–2 packs, and FREE across the UAE on orders of 3 or more packs (mix & match M–L and L–XL). For delivery updates, message us on WhatsApp at +971 54 476 2353 or email mooni.hygine@gmail.com.",
      returnsTitle: "Return & Refund Policy",
      returnsBody: "No Returns — All Sales Final. Because MOONI disposable period panties are intimate personal hygiene products, we cannot accept returns, refunds, or exchanges once an order is placed or delivered. Please review your size carefully using our weight-based Size Guide (M–L: under 60 kg; L–XL: 55–80 kg) before completing payment. If you receive a damaged or incorrect item, contact us within 24 hours of delivery at mooni.hygine@gmail.com or WhatsApp +971 54 476 2353 with your invoice number and photo.",
      cookieTitle: "Cookie Policy",
      cookieBody: "MOONI uses essential browser storage (localStorage) solely to remember your shopping bag items, selected language (English or Arabic), and latest order reference. We do not sell personal data or run third-party advertising trackers."
    }
  },

  ar: {
    meta: { title: "موني | عناية أنثوية فاخرة" },
    announcement: "34.99 درهم للعبوة · اطلبي 3 عبوات أو أكثر واحصلي على توصيل مجاني",
    nav: {
      home: "الرئيسية", shop: "المتجر", why: "لماذا موني", story: "قصتنا",
      faq: "الأسئلة الشائعة", contact: "تواصل معنا", account: "حسابي", cart: "السلة",
      menu: "القائمة", close: "إغلاق"
    },
    hero: {
      eyebrow: "موني · MOONI",
      headline: "راحة تشبه ضوء القمر.",
      lede: "من إلهام بطلتنا «موني» وإيقاع الطبيعة والقمر — عناية مريحة وآمنة بتغطية 360° لأيام التدفق الغزير والنوم الليلي وفترة النفاس بعد الولادة.",
      ctaPrimary: "تسوقي موني",
      ctaSecondary: "اكتشفي موني",
      imgLabel: "سروال موني الصحي للاستخدام الواحد"
    },
    intro: {
      eyebrow: "من نحن · لماذا موني؟",
      heading: "من إلهام بطلتنا «موني». لأن راحتكِ لا تتجزأ.",
      body: "سُمّيت موني نسبةً إلى القمر الذي تتشابه أطواره مع إيقاع الدورة الشهرية، ونسبةً إلى إيمان، وهي فتاة لديها متلازمة داون تُنادى بلقب «موني». اسمها جزء من اسمنا، وكذلك عنايتنا بكل امرأة وبذوي الاحتياجات الخاصة."
    },
    products: {
      eyebrow: "تسوقي موني",
      heading: "مقاسان. معيار واحد للراحة.",
      body: "كل عبوة من موني مصممة بنفس مستوى العناية الفاخرة، بالمقاس الأنسب لك.",
      name1: "موني M–L", name2: "موني L–XL",
      desc: "سروال حيض للاستخدام الواحد بتغطية 360° لليالي خالية من القلق. عبوة من 7 قطع.",
      size: "المقاس", pack: "حجم العبوة", packVal: "7 قطع",
      benefit1: "تغطية 360°", benefit2: "حماية ليلية بلا تسرب", benefit3: "مثالية لفترة النفاس", benefit4: "فائق النعومة والمرونة",
      price: "34.99 درهم",
      perPack: "/ للعبوة",
      bundleTag: "3 عبوات أو أكثر · توصيل مجاني",
      addThree: "أضيفي 3 عبوات",
      cta: "تسوقي الآن"
    },
    why: {
      eyebrow: "مزايا الراحة",
      heading: "مصممة بعناية لكل يوم وفترة النفاس",
      comfortT: "امتصاص عالٍ", comfortD: "حماية مريحة خلال أيام الدورة الشهرية ذات التدفق الغزير، وللنوم الليلي وفترة التعافي بعد الولادة.",
      protectionT: "حزام مطاطي وثبات 360°", protectionD: "حزام خصر مطاطي يمنحكِ ثباتًا محكمًا وحماية ضد التسرب طوال اليوم والليل.",
      softnessT: "قماش ناعم وقابل للتنفس", softnessD: "خامة غير منسوجة فائقة النعومة ومقاومة للحساسية، لطيفة على البشرة الحساسة وتبقيكِ جافة ومرتاحة.",
      womenT: "للاستخدام الواحد وسهلة التخلص", womenD: "ارتديها كملابس داخلية عادية ومزّقي الجانبين للتخلص منها بسهولة دون حاجة للغسيل.",
      f1T: "امتصاص عالٍ", f1D: "حماية مريحة خلال أيام الدورة الشهرية والاستخدام الليلي.",
      f2T: "قماش ناعم", f2D: "غير منسوج بملمس لطيف ومقاوم للحساسية للبشرة الحساسة.",
      f3T: "للاستخدام الواحد", f3D: "تمزيق سهل من الجانبين للتخلص منها دون حاجة للغسيل.",
      f4T: "قابلة للتنفس", f4D: "تبقيكِ منتعشة وجافة ومرتاحة طوال اليوم والليل.",
      f5T: "حزام مطاطي", f5D: "ثبات محكم بتغطية 360° لارتداء آمن مع كل حركة.",
      f6T: "مثالية لفترة النفاس", f6D: "حماية ناعمة وعالية الامتصاص بتغطية 360° صُممت لراحتكِ خلال فترة التعافي بعد الولادة."
    },
    howTo: {
      eyebrow: "طريقة الاستخدام",
      heading: "سهلة الارتداء، سهلة التخلص",
      s1T: "ارتدي", s1D: "ارتديها كالملابس الداخلية العادية — يمنحكِ الحزام المطاطي ثباتًا محكمًا وآمنًا.",
      s2T: "استمتعي بالراحة", s2D: "اضبطيها لمقاس مريح. الخامة الناعمة القابلة للتنفس تبقيكِ جافة — غيّريها كل 4 إلى 6 ساعات.",
      s3T: "مزّقي الجانبين وتخلّصي", s3D: "مزّقي الجانبين لإزالتها والتخلص منها بسهولة. لا حاجة للغسيل."
    },
    specialNeeds: {
      eyebrow: "رعاية شاملة",
      heading: "مصممة لراحة ذوي الاحتياجات الخاصة",
      body: "مستوحاة من «إيمان» (موني)، صُممت كل تفصيلة بعناية لتمنح الراحة والثبات لمرتديتها وتجعل الرعاية أسهل لمقدّمي الرعاية.",
      c1T: "ثابتة مع الحركة", c1D: "تبقى في مكانها مع حركة مرتديتها دون أن تتزحزح.",
      c2T: "ثبات محكم", c2D: "يثبّتها الحزام المطاطي بإحكام وراحة في مكانها.",
      c3T: "لطيفة على البشرة", c3D: "قماش ناعم غير منسوج لملمس لطيف وآمن للبشرة الحساسة.",
      c4T: "رعاية أسهل", c4D: "للاستخدام الواحد: تنظيف سريع دون غسيل لمقدّمي الرعاية."
    },
    quality: {
      eyebrow: "جودة معتمدة",
      heading: "جودة يمكنكِ الوثوق بها",
      manufacturer: "تصنيع: Foshan Yurun Sanitary Article Co., Ltd.",
      iso9001: "نظام إدارة الجودة",
      iso14001: "نظام الإدارة البيئية",
      ce: "فحص فني، EN ISO 12625-8",
      fda: "تسجيل منشأة في الولايات المتحدة",
      sgs: "معايير السلامة وجودة الخامات"
    },
    size: {
      eyebrow: "دليل المقاسات",
      heading: "اختاري مقاسكِ حسب الوزن",
      body: "مقاسان مريحان، كل عبوة تحتوي على 7 قطع بامتصاص عالٍ وحزام مطاطي ناعم.",
      mlWeight: "تحت وزن 60 كجم (مثالي لـ 55 كجم فأقل)",
      lxlWeight: "من 55 إلى 80 كجم (مناسب لوزن 60 كجم فأكثر)",
      bullet1: "امتصاص عالٍ وتغطية 360° ضد التسرب",
      bullet2: "حزام مطاطي لثبات محكم",
      bullet3: "ناعمة وقابلة للتنفس وللاستخدام الواحد (7 قطع/عبوة)",
      cta: "تسوقي مقاسك"
    },
    story: {
      eyebrow: "من نحن · لماذا موني؟",
      heading: "القصة وراء موني",
      body: "سُمّيت موني نسبةً إلى القمر الذي تتشابه أطواره مع إيقاع الدورة الشهرية، ونسبةً إلى إيمان، فتاة لديها متلازمة داون تُنادى بلقب «موني». اسمها جزء من اسمنا، وكذلك التزامنا بالراحة والحرية والعناية بذوي الاحتياجات الخاصة.",
      moonT: "سُمّيت نسبةً إلى القمر",
      moonB: "تتشابه أطوار القمر مع إيقاع الدورة الشهرية، فالقمر هو اسمنا ورمزنا.",
      emanT: "سُمّيت نسبةً إلى إيمان",
      emanB: "موني هو أيضًا اللقب الذي تُنادى به إيمان، وهي فتاة لديها متلازمة داون. اسمها جزء من اسمنا، وكذلك عنايتنا بذوي الاحتياجات الخاصة.",
      cta: "اقرئي قصتنا",
      imgLabel: "سروال موني الصحي للاستخدام الواحد"
    },
    lifestyle: {
      imgLabel: "صور أسلوب حياة مخصصة للثقة والراحة والعناية الذاتية — عنصر نائب",
      fitTitle: "تغطية 360° لليالي خالية من القلق",
      fitDesc: "حماية ناعمة وقابلة للتهوية من جميع الجهات لنوم هادئ بلا تسرب.",
      stretchTitle: "مرونة لطيفة ومريحة",
      stretchDesc: "حزام خصر مرن يتكيف مع جسمك براحة تامة بمقاسي M–L و L–XL."
    },
    reviews: {
      eyebrow: "آراء العميلات",
      heading: "ماذا تقول عميلات موني",
      quote: "سيظهر تقييم العميلة هنا.",
      name: "اسم العميلة",
      placeholderNote: "تُعرض تقييمات مؤقتة أثناء التطوير — لا توجد تقييمات حقيقية بعد."
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      heading: "الأسئلة الشائعة",
      q1: "متى يجب عليّ استخدام فوط موني؟", a1: "تم تصميمها خصيصًا لأيام الدورة الشهرية الأولى ذات التدفق الغزير، وللاستخدام الليلي، ولأيام فترة التعافي بعد الولادة. غيّريها كل 4 إلى 6 ساعات لتشعري بالانتعاش والجفاف.",
      q2: "هل فوط موني آمنة للبشرة الحساسة؟", a2: "بالتأكيد! صُممت من مواد غير منسوجة فائقة النعومة تسمح بالتهوية، وهي آمنة ومقاومة للحساسية تمامًا لتضمن لكِ الراحة.",
      q3: "كيف أختار المقاس المناسب؟", a3: "تتوفر موني بمقاسين لتناسب احتياجاتكِ تمامًا: مقاس M–L للنساء تحت وزن 60 كجم (مثالي لـ 55 كجم فأقل)، ومقاس L–XL للوزن من 55 إلى 80 كجم (مناسب لوزن 60 كجم فأكثر).",
      q4: "كيف أرتدي فوط موني وأتخلص منها؟", a4: "ارتديها كالملابس الداخلية العادية واضبطيها لثبات مريح، وعند الانتهاء مزّقي الجانبين لإزالتها والتخلص منها بسهولة دون أي غسيل.",
      q5: "هل موني مناسبة لذوي الاحتياجات الخاصة؟", a5: "نعم! سُمّيت موني نسبةً إلى إيمان (فتاة لديها متلازمة داون) وصُممت لراحة ذوي الاحتياجات الخاصة: ثابتة مع الحركة، ثبات محكم، لطيفة على البشرة، وسهلة التخلص دون غسيل لمقدّمي الرعاية.",
      q6: "كم عدد القطع في العبوة وما هو السعر؟", a6: "تحتوي كل عبوة على 7 قطع بسعر 34.99 درهم. وعند طلب 3 عبوات أو أكثر (104.97 درهم لـ 3 عبوات) تحصلين على توصيل مجاني، مع إمكانية المزج بين مقاسي M–L و L–XL.",
      q7: "ما هي شهادات الجودة التي تحملها موني؟", a7: "تُصنع فوط موني لدى Foshan Yurun Sanitary Article Co., Ltd. وتحمل شهادات ISO 9001:2015 و ISO 14001 و CE (EN ISO 12625-8) وتسجيل منشأة FDA في الولايات المتحدة و SGS و MSDS.",
      q8: "هل تناسب موني الاستخدام النهاري والليلي؟", a8: "نعم! بفضل تغطية 360° ضد التسرب والقلب فائق الامتصاص والخامة القابلة للتنفس، تمنحكِ موني راحة وحماية طوال اليوم والليل.",
      more: "هل لديكِ سؤال آخر؟ تواصلي معنا في أي وقت عبر إنستغرام @mooni.ae أو صفحة التواصل."
    },
    newsletter: {
      heading: "انضمي إلى دائرة موني",
      body: "احصلي على آخر التحديثات والعروض وأخبار موني.",
      placeholder: "بريدك الإلكتروني",
      cta: "انضمي الآن",
      note: "بالاشتراك، أنتِ توافقين على تلقي رسائل تسويقية من موني."
    },
    footer: {
      about: "عناية أنثوية فاخرة صُممت للراحة والثقة والنعومة اليومية.",
      shopH: "المتجر", shop: "المتجر", story: "قصتنا", why: "لماذا موني", faq: "الأسئلة الشائعة",
      helpH: "المساعدة", contact: "تواصل معنا", shipping: "سياسة الشحن", returns: "سياسة الإرجاع والاسترداد",
      legalH: "قانوني", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام", cookies: "سياسة ملفات تعريف الارتباط",
      newsletterH: "النشرة البريدية", placeholder: "البريد الإلكتروني", cta: "انضمي",
      copyright: "© موني. جميع الحقوق محفوظة."
    },

    whyPage: {
      eyebrow: "لماذا موني",
      heading: "خمس مزايا في فوطة واحدة مريحة",
      intro: "فوط موني للاستخدام الواحد مصممة لحماية مريحة وخالية من القلق خلال الدورة الشهرية وفترة النفاس ورعاية ذوي الاحتياجات الخاصة: ناعمة على البشرة، سريعة الامتصاص، وسهلة التخلص.",
      comfortD: "امتصاص عالٍ لحماية مريحة خلال أيام التدفق الغزير والنوم الليلي وفترة التعافي بعد الولادة.",
      protectionD: "تغطية 360° ضد التسرب مع حزام مطاطي محكم يبقى ثابتًا مع الحركة طوال اليوم والليل.",
      softnessD: "قماش غير منسوج فائق النعومة وقابل للتنفس ومقاوم للحساسية، آمن للبشرة الحساسة.",
      womenD: "ارتديها كالملابس الداخلية ومزّقي الجانبين للتخلص منها دون غسيل — راحة يومية ورعاية أسهل لمقدّمي الرعاية.",
      note: "تصنيع: Foshan Yurun Sanitary Article Co., Ltd. · شهادات ISO 9001:2015 و ISO 14001 و CE (EN ISO 12625-8) و FDA و SGS و MSDS."
    },

    shopPage: {
      eyebrow: "تسوقي موني",
      heading: "تسوقي موني",
      body: "تقدم موني حاليًا مقاسين، وكلاهما مصمم بنفس معيار الراحة الفاخر."
    },

    product: {
      galleryLabel: "صورة المنتج — عنصر نائب",
      quantity: "الكمية",
      addToCart: "أضيفي إلى السلة",
      buyNow: "اشتري الآن",
      added: "أُضيف إلى السلة",
      tabDescription: "الوصف",
      tabBenefits: "الفوائد الرئيسية",
      tabDetails: "تفاصيل المنتج",
      tabSize: "معلومات المقاس",
      tabMaterials: "الخامات",
      tabHowTo: "طريقة الاستخدام",
      tabCare: "العناية والتخزين",
      tabDelivery: "التوصيل",
      tabReturns: "الإرجاع",
      tabFaq: "الأسئلة الشائعة",
      descBody: "تمنحكِ فوط موني للاستخدام الواحد حماية موثوقة بتغطية 360° وملمس ناعم قابل للتنفس. مصممة خصيصًا لأيام التدفق الغزير والنوم الليلي وفترة التعافي بعد الولادة وراحة ذوي الاحتياجات الخاصة.",
      detailsBody: "7 قطع في كل عبوة · تغطية 360° ضد التسرب · امتصاص عالٍ · استخدام نهاري وليلي · جوانب قابلة للتمزيق للتخلص السهل · 34.99 درهم للعبوة.",
      sizeBody: "M–L: للنساء تحت وزن 60 كجم (مثالي لـ 55 كجم فأقل). L–XL: من 55 إلى 80 كجم (مناسب لوزن 60 كجم فأكثر). كلا المقاسين بحزام مطاطي لثبات محكم.",
      materialsBody: "قماش غير منسوج فائق النعومة وقابل للتنفس ومقاوم للحساسية مع قلب عالي الامتصاص — لطيف على البشرة الحساسة. تصنيع Foshan Yurun Sanitary Article Co., Ltd. (ISO 9001:2015، ISO 14001، CE EN ISO 12625-8، FDA، SGS، MSDS).",
      howToBody: "1. ارتديها كالملابس الداخلية العادية لثبات محكم وآمن. 2. استمتعي بالراحة وغيّريها كل 4 إلى 6 ساعات للبقاء جافة ومنتعشة. 3. مزّقي الجانبين للتخلص منها بسهولة دون غسيل.",
      careBody: "تُحفظ في مكان بارد وجاف بعيدًا عن أشعة الشمس المباشرة. للاستخدام الواحد فقط — لا تُرمى في المرحاض؛ تُلف وتُرمى في سلة المهملات.",
      deliveryBody: "رسوم التوصيل 25 درهم لجميع إمارات الدولة عند طلب 1–2 عبوة، وتوصيل مجاني لجميع الإمارات عند طلب 3 عبوات أو أكثر (104.97 درهم لـ 3 عبوات — يمكنكِ المزج بين M–L و L–XL).",
      returnsBody: "حرصًا على الصحة والنظافة الشخصية، جميع مبيعات موني نهائية ولا يُقبل الإرجاع أو الاستبدال. راجعي ",
      returnsLink: "سياسة الإرجاع والاسترداد",
      relatedHeading: "قد يعجبك أيضًا",
      backToShop: "العودة إلى المتجر"
    },

    cartPage: {
      eyebrow: "سلتك",
      heading: "سلة التسوق",
      emptyTitle: "سلتك فارغة",
      emptyBody: "يبدو أنك لم تضيفي أي منتج بعد.",
      emptyCta: "متابعة التسوق",
      subtotal: "المجموع الفرعي",
      delivery: "التوصيل",
      freeDelivery: "مجاني",
      standardDelivery: "25.00 درهم (جميع الإمارات)",
      total: "الإجمالي",
      shippingNote: "رسوم التوصيل 25 درهم لجميع الإمارات · توصيل مجاني عند طلب 3 عبوات أو أكثر (يمكنك المزج بين M–L و L–XL).",
      checkout: "الدفع",
      continueShopping: "متابعة التسوق",
      size: "المقاس"
    },

    checkoutPage: {
      eyebrow: "الدفع",
      heading: "إتمام الطلب",
      contactHeading: "معلومات التواصل",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      deliveryHeading: "عنوان التوصيل",
      address: "عنوان التوصيل",
      emirate: "الإمارة / المدينة",
      country: "الدولة",
      instructions: "تعليمات التوصيل",
      instructionsOptional: "(اختياري)",
      paymentHeading: "الدفع الإلكتروني",
      paymentNote: "الدفع الإلكتروني فقط — خدمة الدفع عند الاستلام غير متوفرة.",
      payCard: "بطاقة ائتمان / خصم و Apple Pay (رابط دفع آمن)",
      payCardSub: "فيزا · ماستركارد · Apple Pay · تأكيد فوري",
      summaryHeading: "ملخص الطلب",
      promoPlaceholder: "كود الخصم",
      applyPromo: "تطبيق",
      subtotal: "المجموع الفرعي",
      shipping: "التوصيل داخل الإمارات",
      shippingTbd: "25.00 درهم",
      total: "الإجمالي",
      noReturnNote: "حرصًا على النظافة الشخصية، لا يوجد إرجاع (جميع المبيعات نهائية). يمكنكِ تطبيق أكواد الخصم في صفحة الدفع Stripe.",
      placeOrder: "المتابعة للدفع الإلكتروني",
      placeOrderNote: "رابط دفع إلكتروني آمن — تم إلغاء الدفع عند الاستلام.",
      successTitle: "ملخص طلبك جاهز للدفع الإلكتروني",
      successBody: "تم حفظ رقم مرجع طلبك. أكملي الدفع عبر الرابط أدناه."
    },

    accountPage: {
      eyebrow: "حسابي",
      heading: "حسابي",
      loginTab: "تسجيل الدخول",
      registerTab: "إنشاء حساب",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      fullName: "الاسم الكامل",
      loginCta: "تسجيل الدخول",
      registerCta: "إنشاء حساب",
      guestNote: "لست بحاجة إلى حساب للتسوق — يمكنك دائمًا إتمام الطلب كضيفة.",
      guestCta: "الدفع كضيفة",
      navOrders: "الطلبات",
      navStatus: "حالة الطلب",
      navAddresses: "العناوين",
      navProfile: "الملف الشخصي",
      navLogout: "تسجيل الخروج",
      ordersEmpty: "لا توجد طلبات بعد — سيظهر سجل طلباتك هنا.",
      statusEmpty: "ستظهر متابعة حالة الطلب هنا بعد تقديم طلب.",
      addressesEmpty: "لا توجد عناوين محفوظة بعد.",
      addAddress: "إضافة عنوان",
      profileNote: "ستتمكنين من تعديل بيانات ملفك الشخصي هنا.",
      logoutNote: "هذا عرض تجريبي للواجهة الأمامية — لا يوجد حساب حقيقي بعد."
    },

    ourStoryPage: {
      eyebrow: "من نحن · لماذا موني؟",
      heading: "القصة وراء موني",
      intro: "من إلهام بطلتنا «موني» وإيقاع الطبيعة والقمر، نبتكر لكِ عناية تمنحكِ حرية الحركة وراحة البال في كل وقت — لأن راحتكِ لا تتجزأ.",
      whyT: "سُمّيت نسبةً إلى إيمان («موني»)", whyB: "موني هو اللقب الذي تُنادى به إيمان — هي فتاة لديها متلازمة داون. اسمها جزء من اسمنا، وكذلك عنايتنا بذوي الاحتياجات الخاصة ومقدّمي الرعاية — بتصميم حماية تبقى ثابتة مع الحركة، لطيفة على البشرة الحساسة، وسهلة التخلص دون غسيل.",
      missionT: "رسالتنا", missionB: "تقديم حماية مريحة وآمنة ومقاومة للحساسية بتغطية 360° ترافق كل امرأة في أيام التدفق الغزير والنوم الليلي وفترة النفاس ورعاية ذوي الاحتياجات الخاصة.",
      valuesT: "قيم العلامة التجارية",
      value1: "الراحة", value2: "الثقة", value3: "الرعاية الشاملة", value4: "الجودة المعتمدة", value5: "لطيفة على البشرة", value6: "راحة البال",
      meaningT: "سُمّيت نسبةً إلى القمر", meaningB: "تتشابه أطوار القمر مع إيقاع الدورة الشهرية، فالقمر هو اسمنا ورمزنا — تذكيرًا بأن راحتكِ وعنايتكِ تستحقان النعومة والهدوء دائمًا.",
      philosophyT: "فلسفة المنتج", philosophyB: "خمس مزايا في فوطة واحدة مريحة: امتصاص عالٍ، قماش ناعم غير منسوج ومقاوم للحساسية، خامة قابلة للتنفس، حزام مطاطي بثبات 360°، وتخلص سهل بتمزيق الجانبين دون غسيل.",
      visionT: "جودة يمكنكِ الوثوق بها", visionB: "تُصنع منتجات موني لدى Foshan Yurun Sanitary Article Co., Ltd. وفق أعلى المعايير العالمية: ISO 9001:2015، ISO 14001، CE (EN ISO 12625-8)، تسجيل منشأة FDA في الولايات المتحدة، SGS و MSDS."
    },

    contactPage: {
      eyebrow: "تواصل معنا",
      heading: "تواصل معنا",
      body: "يسعدنا تواصلك معنا. املئي النموذج أو تواصلي معنا مباشرة عبر التفاصيل أدناه.",
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      phoneOptional: "(اختياري)",
      orderNumber: "رقم الطلب",
      orderNumberOptional: "(اختياري)",
      subject: "الموضوع",
      message: "الرسالة",
      submit: "إرسال الرسالة",
      successNote: "شكرًا لكِ — تم إرسال رسالتك إلى فريق موني (mooni.hygine@gmail.com).",
      infoHeading: "تواصلي معنا",
      emailLabel: "البريد الإلكتروني لخدمة العملاء",
      emailValue: "mooni.hygine@gmail.com",
      whatsappLabel: "واتساب",
      whatsappValue: "+971 54 476 2353",
      instagramLabel: "إنستغرام",
      instagramValue: "@mooni.ae",
      businessLabel: "معلومات الشركة",
      businessValue: "موني ش م ح ذ م م — مدينة الشارقة للنشر (المنطقة الحرة)، الشارقة، الإمارات · رقم الرخصة 4426747.01"
    },

    faqPage: {
      eyebrow: "الأسئلة الشائعة",
      heading: "الأسئلة الشائعة",
      body: "اعثري على إجاباتك أدناه. سيتم إضافة المزيد من الأسئلة مع نمو موني."
    },

    policy: {
      updated: "موني ش م ح ذ م م (مدينة الشارقة للنشر - المنطقة الحرة، رقم الرخصة 4426747.01) · آخر تحديث ديسمبر 2026",
      privacyTitle: "سياسة الخصوصية",
      privacyBody: "تجمع شركة موني ش م ح ذ م م فقط معلومات التواصل والتوصيل التي تقدمينها عند إتمام الطلب (الاسم، البريد الإلكتروني، رقم الهاتف الإماراتي، وعنوان التوصيل) لتجهيز طلبك وإصدار الفاتورة وتوصيله داخل الإمارات. تتم معالجة جميع المدفوعات الإلكترونية بأمان عبر Stripe ولا تقوم موني برؤية أو حفظ بيانات بطاقتك. لأي استفسار، تواصلي عبر mooni.hygine@gmail.com أو واتساب +971 54 476 2353.",
      termsTitle: "الشروط والأحكام",
      termsBody: "تُدار جميع الطلبات في متجر موني بواسطة شركة موني ش م ح ذ م م (مدينة الشارقة للنشر - المنطقة الحرة، الإمارات، رقم الرخصة 4426747.01). الأسعار بالدرهم الإماراتي (AED). الدفع إلكتروني فقط (لا يتوفر الدفع عند الاستلام). بإتمام الطلب، توافقين على أن جميع مبيعات منتجات العناية الشخصية نهائية ولا تُقبل المرتجعات.",
      shippingTitle: "سياسة الشحن",
      shippingBody: "توصّل موني إلى جميع إمارات الدولة السبع. رسوم التوصيل ثابتة بقيمة 25 درهمًا لجميع أنحاء الإمارات للطلبات من 1 إلى 2 عبوة، وتوصيل مجاني لجميع الإمارات عند طلب 3 عبوات أو أكثر (مع إمكانية المزج بين مقاسي M–L و L–XL). لمتابعة طلبك، تواصلي معنا عبر واتساب +971 54 476 2353 أو البريد mooni.hygine@gmail.com.",
      returnsTitle: "سياسة الإرجاع والاسترداد",
      returnsBody: "لا يوجد إرجاع — جميع المبيعات نهائية. نظرًا لأن فوط موني للاستخدام الواحد هي منتجات عناية ونظافة شخصية، لا يمكننا قبول الإرجاع أو الاستبدال أو الاسترداد بعد إتمام الطلب أو التوصيل. يرجى التأكد من اختيار المقاس المناسب عبر دليل المقاسات (M–L: تحت 60 كجم؛ L–XL: من 55 إلى 80 كجم) قبل الدفع. في حال وصول منتج تالف أو غير مطابق للطلب، يرجى التواصل خلال 24 ساعة من الاستلام عبر mooni.hygine@gmail.com أو واتساب +971 54 476 2353 مع رقم الفاتورة وصورة للمنتج.",
      cookieTitle: "سياسة ملفات تعريف الارتباط",
      cookieBody: "يستخدم موقع موني التخزين الأساسي في المتصفح (localStorage) فقط لحفظ منتجات سلة التسوق واللغة المختارة (العربية أو الإنجليزية) وآخر رقم طلب. نحن لا نبيع بياناتك الشخصية ولا نستخدم أدوات تتبع إعلانية."
    }
  }
};

(function () {
  function getValue(dict, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), dict);
  }

  function applyTranslations(lang) {
    const dict = MOONI_I18N[lang] || MOONI_I18N.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getValue(dict, el.getAttribute("data-i18n"));
      if (val !== undefined) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.getAttribute("data-i18n-attr").split("|").forEach((pair) => {
        const [attr, key] = pair.split(":");
        const val = getValue(dict, key);
        if (val !== undefined) el.setAttribute(attr, val);
      });
    });

    const titleVal = getValue(dict, "meta.title");
    if (titleVal) document.title = titleVal;
  }

  function readSavedLang() {
    try {
      const v = localStorage.getItem("mooni_lang");
      if (v === "ar" || v === "en") return v;
    } catch (e) {}
    return null;
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("mooni_lang", lang);
    } catch (e) {}
  }

  function setLanguage(lang) {
    const isAr = lang === "ar";
    document.documentElement.setAttribute("lang", isAr ? "ar" : "en");
    document.documentElement.setAttribute("dir", isAr ? "rtl" : "ltr");
    document.body.classList.toggle("lang-ar", isAr);
    saveLang(lang);
    applyTranslations(lang);

    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = isAr ? "EN | العربية" : "EN | عربي";
      btn.setAttribute("aria-label", isAr ? "Switch to English" : "التبديل إلى العربية");
    });

    document.dispatchEvent(new CustomEvent("mooni:langchange", { detail: { lang } }));
  }

  function initLang() {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    const saved = readSavedLang();
    const lang = (urlLang === "ar" || urlLang === "en") ? urlLang : (saved === "ar" ? "ar" : "en");
    setLanguage(lang);

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lang-toggle]");
      if (!trigger) return;
      const current = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
      setLanguage(current === "ar" ? "en" : "ar");
    });
  }

  window.MOONI_setLanguage = setLanguage;
  window.MOONI_applyTranslations = applyTranslations;
  window.MOONI_t = function (lang, path) {
    return getValue(MOONI_I18N[lang] || MOONI_I18N.en, path);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLang);
  } else {
    initLang();
  }
})();
