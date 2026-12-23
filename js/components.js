/* =========================================================
   MOONI — Shared header / footer / announcement bar
   Injected via JS so every page shares one source of truth
   without needing a server (works fine over file://).
   ========================================================= */

(function () {
  function svgIcon(name) {
    const icons = {
      account: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c1.6-3.8 5-5.6 7.5-5.6s5.9 1.8 7.5 5.6" stroke-linecap="round"/></svg>',
      bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6.5 8.5h11l.9 11.2a1.5 1.5 0 01-1.5 1.6H7.1a1.5 1.5 0 01-1.5-1.6l.9-11.2z"/><path d="M9 8.5V7a3 3 0 016 0v1.5" stroke-linecap="round"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none"/></svg>',
      whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 01-11.8 7l-3.7 1 1-3.6A8 8 0 1120 11.5z"/><path d="M9.5 9.2c.2-.4.5-.4.8-.3l1.1.5c.3.1.4.4.3.7l-.4.8c.5.9 1.3 1.7 2.2 2.2l.8-.4c.3-.1.6 0 .7.3l.5 1.1c.1.3.1.6-.3.8-.7.4-1.7.5-2.6.1-1.9-.8-3.8-2.7-4.6-4.6-.4-.9-.3-1.9.1-2.6z"/></svg>'
    };
    return icons[name] || "";
  }

  const NAV_LINKS = [
    { href: "index.html", key: "nav.home", id: "home" },
    { href: "shop.html", key: "nav.shop", id: "shop" },
    { href: "why-mooni.html", key: "nav.why", id: "why" },
    { href: "our-story.html", key: "nav.story", id: "story" },
    { href: "faq.html", key: "nav.faq", id: "faq" },
    { href: "contact.html", key: "nav.contact", id: "contact" }
  ];

  function navItemsHTML(current, isMobile) {
    return NAV_LINKS.map((l) => {
      const current_attr = l.id === current ? ' aria-current="page"' : "";
      return `<li><a href="${l.href}" data-i18n="${l.key}"${current_attr}>${l.key}</a></li>`;
    }).join("");
  }

  function headerHTML(current) {
    return `
    <div class="announcement-bar" id="announcementBar">
      <span data-i18n="announcement">AED 34.99 per pack · Buy 3+ packs &amp; get FREE delivery</span>
      <button class="close-announcement" aria-label="Dismiss announcement" data-close-announcement>&times;</button>
    </div>
    <header class="site-header">
      <div class="container nav-inner">
        <a href="index.html" class="logo-link" aria-label="MOONI home">
          <img src="images/Artboard2@3x.png" alt="MOONI | موني" class="logo-mark">
        </a>
        <nav class="main-nav" aria-label="Primary">
          <ul>${navItemsHTML(current)}</ul>
        </nav>
        <div class="nav-actions">
          <button class="lang-switch header-only" data-lang-toggle aria-label="Switch language">EN | عربي</button>
          <a href="account.html" class="icon-btn header-only" aria-label="Account" data-i18n-attr="aria-label:nav.account">${svgIcon("account")}</a>
          <a href="cart.html" class="icon-btn" aria-label="Cart" data-i18n-attr="aria-label:nav.cart">
            ${svgIcon("bag")}
            <span class="cart-count" id="cartCount" hidden>0</span>
          </a>
          <button class="hamburger" id="hamburgerBtn" aria-label="Menu" aria-expanded="false" aria-controls="mobileNav">
            <span></span>
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-nav" id="mobileNav">
      <div class="mobile-nav-head">
        <a href="index.html" class="logo-link">
          <img src="images/Artboard2@3x.png" alt="MOONI | موني" class="logo-mark">
        </a>
        <button class="hamburger" id="mobileNavClose" aria-label="Close menu">
          <span></span>
        </button>
      </div>
      <ul>${navItemsHTML(current, true)}</ul>
      <div class="mobile-nav-foot">
        <button class="btn btn-outline-dark btn-sm" data-lang-toggle>EN | عربي</button>
        <a href="account.html" class="btn btn-outline-dark btn-sm" data-i18n="nav.account">Account</a>
      </div>
    </div>
    `;
  }

  function footerHTML() {
    const year = new Date().getFullYear();
    return `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo-link">
            <img src="images/Group@3x.png" alt="MOONI | موني" class="logo-mark">
          </a>
          <p data-i18n="footer.about">Premium feminine care designed for comfort, confidence, and everyday softness.</p>
          <div class="footer-social">
            <a href="https://www.instagram.com/mooni.ae" target="_blank" rel="noopener noreferrer" aria-label="Instagram @mooni.ae">${svgIcon("instagram")}</a>
            <a href="https://wa.me/971544762353" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +971 54 476 2353">${svgIcon("whatsapp")}</a>
          </div>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.shopH">Shop</h4>
          <ul>
            <li><a href="shop.html" data-i18n="footer.shop">Shop</a></li>
            <li><a href="our-story.html" data-i18n="footer.story">Our Story</a></li>
            <li><a href="why-mooni.html" data-i18n="footer.why">Why MOONI</a></li>
            <li><a href="faq.html" data-i18n="footer.faq">FAQ</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.helpH">Help</h4>
          <ul>
            <li><a href="contact.html" data-i18n="footer.contact">Contact Us</a></li>
            <li><a href="shipping-policy.html" data-i18n="footer.shipping">Shipping Policy</a></li>
            <li><a href="returns-policy.html" data-i18n="footer.returns">Return &amp; Refund Policy</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.legalH">Legal</h4>
          <ul>
            <li><a href="privacy-policy.html" data-i18n="footer.privacy">Privacy Policy</a></li>
            <li><a href="terms.html" data-i18n="footer.terms">Terms &amp; Conditions</a></li>
            <li><a href="cookie-policy.html" data-i18n="footer.cookies">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span data-i18n="footer.copyright">© MOONI. All rights reserved.</span>
        <div class="legal-links">
          <a href="privacy-policy.html" data-i18n="footer.privacy">Privacy Policy</a>
          <a href="terms.html" data-i18n="footer.terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
    `;
  }

  function mountHeaderFooter() {
    const headerMount = document.getElementById("site-header");
    const footerMount = document.getElementById("site-footer");
    const current = document.body.getAttribute("data-page") || "";

    if (headerMount) headerMount.innerHTML = headerHTML(current);
    if (footerMount) footerMount.innerHTML = footerHTML();

    if (window.MOONI_applyTranslations) {
      const lang = document.documentElement.getAttribute("lang") || "en";
      window.MOONI_applyTranslations(lang);
    }

    initHeaderBehavior();
    if (window.MOONI_updateCartCount) window.MOONI_updateCartCount();
    if (window.MOONI_syncInternalLinks) window.MOONI_syncInternalLinks();
  }

  function initHeaderBehavior() {
    const bar = document.getElementById("announcementBar");
    const closeBtn = bar && bar.querySelector("[data-close-announcement]");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        bar.hidden = true;
        try { sessionStorage.setItem("mooni_announcement_dismissed", "1"); } catch (e) {}
      });
    }
    try {
      if (bar && sessionStorage.getItem("mooni_announcement_dismissed")) bar.hidden = true;
    } catch (e) {}

    const hamburger = document.getElementById("hamburgerBtn");
    const mobileNav = document.getElementById("mobileNav");
    const mobileClose = document.getElementById("mobileNavClose");

    function openMobileNav() {
      mobileNav.classList.add("is-open");
      hamburger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function closeMobileNav() {
      mobileNav.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    if (hamburger) hamburger.addEventListener("click", openMobileNav);
    if (mobileClose) mobileClose.addEventListener("click", closeMobileNav);
    if (mobileNav) {
      mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileNav));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHeaderFooter);
  } else {
    mountHeaderFooter();
  }
})();
