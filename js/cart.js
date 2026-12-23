/* =========================================================
   MOONI — Cart (client-side, localStorage + window.name + URL sync)
   Works reliably across HTTP(S) and local file:// browsing in all browsers.
   ========================================================= */

(function () {
  const STORAGE_KEY = "mooni_cart";
  const STATE_PREFIX = "MOONI_STATE:";
  const URL_PARAM = "mcart";
  let memoryState = null;

  function canUseLocalStorage() {
    try {
      const k = "__mooni_ls_test__";
      localStorage.setItem(k, "1");
      const ok = localStorage.getItem(k) === "1";
      localStorage.removeItem(k);
      return ok;
    } catch (e) {
      return false;
    }
  }

  const STORAGE_OK = canUseLocalStorage();
  const USE_URL_CARRY = window.location.protocol === "file:" || !STORAGE_OK;

  function normalizeItems(items) {
    if (!Array.isArray(items)) return [];
    return items
      .filter((i) => i && typeof i.id === "string" && Number(i.qty) > 0)
      .map((i) => ({ id: i.id, qty: Math.floor(Number(i.qty)) }));
  }

  function encodeUrlState(state) {
    const ts = Number(state.updatedAt) || Date.now();
    const parts = normalizeItems(state.items).map((i) => encodeURIComponent(i.id) + ":" + i.qty);
    return ts + "~" + parts.join(",");
  }

  function decodeUrlState(raw) {
    if (!raw || typeof raw !== "string") return null;
    const sep = raw.indexOf("~");
    if (sep === -1) return null;
    const ts = Number(raw.slice(0, sep));
    if (!Number.isFinite(ts) || ts <= 0) return null;
    const rest = raw.slice(sep + 1);
    if (!rest) {
      return { items: [], updatedAt: ts };
    }
    const items = [];
    rest.split(",").forEach((pair) => {
      const idx = pair.lastIndexOf(":");
      if (idx <= 0) return;
      const id = decodeURIComponent(pair.slice(0, idx));
      const qty = Math.floor(Number(pair.slice(idx + 1)));
      if (id && qty > 0) items.push({ id: id, qty: qty });
    });
    return { items: normalizeItems(items), updatedAt: ts };
  }

  function readUrlState() {
    try {
      const params = new URLSearchParams(window.location.search);
      return decodeUrlState(params.get(URL_PARAM));
    } catch (e) {
      return null;
    }
  }

  function parseCartPayload(raw) {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return { items: normalizeItems(parsed), updatedAt: 1 };
      }
      if (parsed && Array.isArray(parsed.items)) {
        return {
          items: normalizeItems(parsed.items),
          updatedAt: Number(parsed.updatedAt) || 1
        };
      }
    } catch (e) {}
    return null;
  }

  function readLocalState() {
    if (!STORAGE_OK) return null;
    try {
      return parseCartPayload(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return null;
    }
  }

  function writeLocalState(state) {
    if (!STORAGE_OK) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function readWindowState() {
    try {
      if (typeof window.name === "string" && window.name.indexOf(STATE_PREFIX) === 0) {
        const parsed = JSON.parse(window.name.slice(STATE_PREFIX.length));
        if (parsed && parsed.cart && Array.isArray(parsed.cart.items)) {
          return {
            items: normalizeItems(parsed.cart.items),
            updatedAt: Number(parsed.cart.updatedAt) || 1
          };
        }
      }
    } catch (e) {}
    return null;
  }

  function writeWindowState(state) {
    try {
      let envelope = {};
      if (typeof window.name === "string" && window.name.indexOf(STATE_PREFIX) === 0) {
        envelope = JSON.parse(window.name.slice(STATE_PREFIX.length)) || {};
      }
      envelope.cart = state;
      window.name = STATE_PREFIX + JSON.stringify(envelope);
    } catch (e) {}
  }

  function getState() {
    const candidates = [memoryState, readUrlState(), readLocalState(), readWindowState()].filter(Boolean);
    if (!candidates.length) {
      return { items: [], updatedAt: 0 };
    }
    candidates.sort((a, b) => b.updatedAt - a.updatedAt);
    const latest = candidates[0];
    memoryState = {
      items: latest.items.map((i) => ({ id: i.id, qty: i.qty })),
      updatedAt: latest.updatedAt
    };
    return memoryState;
  }

  function buildLinkWithCart(rawHref, state) {
    if (!rawHref || !state || !state.updatedAt) return rawHref;
    const trimmed = rawHref.trim();
    if (
      !trimmed ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("tel:") ||
      trimmed.startsWith("javascript:") ||
      /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ) {
      return rawHref;
    }

    const hashIdx = trimmed.indexOf("#");
    const hash = hashIdx >= 0 ? trimmed.slice(hashIdx) : "";
    const beforeHash = hashIdx >= 0 ? trimmed.slice(0, hashIdx) : trimmed;

    const qIdx = beforeHash.indexOf("?");
    const path = qIdx >= 0 ? beforeHash.slice(0, qIdx) : beforeHash;
    const query = qIdx >= 0 ? beforeHash.slice(qIdx + 1) : "";

    if (!/\.html$/i.test(path)) return rawHref;

    const params = new URLSearchParams(query);
    params.set(URL_PARAM, encodeUrlState(state));
    return path + "?" + params.toString() + hash;
  }

  function syncInternalLinks() {
    if (!USE_URL_CARRY) return;
    const state = getState();
    if (!state.updatedAt) return;
    document.querySelectorAll("a[href]").forEach((a) => {
      const raw = a.getAttribute("href");
      const next = buildLinkWithCart(raw, state);
      if (next !== raw) a.setAttribute("href", next);
    });
  }

  function getCart() {
    return getState().items.map((i) => ({ id: i.id, qty: i.qty }));
  }

  function saveCart(cart) {
    const state = {
      items: normalizeItems(cart),
      updatedAt: Date.now()
    };
    memoryState = state;
    writeLocalState(state);
    writeWindowState(state);
    updateCartCount();
    syncInternalLinks();
    document.dispatchEvent(new CustomEvent("mooni:cartchange", { detail: { cart: state.items } }));
  }

  function getDefaultAddQty() {
    return (window.MOONI_PRICING && window.MOONI_PRICING.defaultQty) || 3;
  }

  function getFreeDeliveryMinQty() {
    return (window.MOONI_PRICING && window.MOONI_PRICING.freeDeliveryMinQty) || 3;
  }

  function addToCart(productId, qty, options) {
    if (!productId) return;
    const parsedQty = Number(qty);
    qty = parsedQty > 0 ? Math.floor(parsedQty) : getDefaultAddQty();
    const cart = getCart();
    const existing = cart.find((i) => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty: qty });
    }
    saveCart(cart);
    if (!options || options.silent !== true) {
      showCartToast(productId, qty);
    }
  }

  function updateQty(productId, qty) {
    let cart = getCart();
    qty = Math.floor(Number(qty) || 0);
    if (qty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    } else {
      const item = cart.find((i) => i.id === productId);
      if (item) item.qty = qty;
    }
    saveCart(cart);
  }

  function removeFromCart(productId) {
    const cart = getCart().filter((i) => i.id !== productId);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function cartCount() {
    return getCart().reduce((sum, i) => sum + i.qty, 0);
  }

  function updateCartCount() {
    const count = cartCount();
    document.querySelectorAll("#cartCount, .cart-count").forEach((el) => {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
  }

  let toastTimer = null;
  function showCartToast(productId, qty) {
    if (!document.body) return;
    const lang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
    const products = window.MOONI_PRODUCTS || [];
    const product = products.find((p) => p.id === productId);
    const name = product ? product.name[lang] : "MOONI";

    let toast = document.getElementById("mooniCartToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "mooniCartToast";
      toast.className = "cart-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    const totalQty = cartCount();
    const freeUnlocked = totalQty >= getFreeDeliveryMinQty();
    const msg = lang === "ar"
      ? "تمت إضافة " + name + " (×" + qty + ")" + (freeUnlocked ? " · توصيل مجاني ✓" : "")
      : "Added " + name + " (×" + qty + ")" + (freeUnlocked ? " · FREE Delivery ✓" : "");
    const cta = lang === "ar" ? "عرض السلة ←" : "View Cart →";
    const cartHref = USE_URL_CARRY ? buildLinkWithCart("cart.html", getState()) : "cart.html";

    toast.innerHTML =
      '<span class="cart-toast-text">' + msg + '</span>' +
      '<a href="' + cartHref + '" class="cart-toast-link">' + cta + '</a>';

    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3600);
  }

  function flashButtonAdded(btn) {
    if (!btn) return;
    const lang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
    if (!btn.dataset.originalLabel) {
      btn.dataset.originalLabel = btn.textContent;
    }
    btn.textContent = lang === "ar" ? "أُضيف ✓" : "Added ✓";
    if (btn._addedTimer) clearTimeout(btn._addedTimer);
    btn._addedTimer = setTimeout(() => {
      const i18nKey = btn.getAttribute("data-i18n");
      const currentLang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
      if (i18nKey && window.MOONI_t) {
        const translated = window.MOONI_t(currentLang, i18nKey);
        if (translated) {
          btn.textContent = translated;
          delete btn.dataset.originalLabel;
          return;
        }
      }
      if (btn.dataset.originalLabel) {
        btn.textContent = btn.dataset.originalLabel;
        delete btn.dataset.originalLabel;
      }
    }, 1400);
  }

  document.addEventListener("click", function (e) {
    const addBtn = e.target.closest("[data-add-to-cart]");
    if (addBtn) {
      e.preventDefault();
      const id = addBtn.getAttribute("data-add-to-cart");
      const attrQty = Number(addBtn.getAttribute("data-qty"));
      const qty = attrQty > 0 ? attrQty : getDefaultAddQty();
      addToCart(id, qty);
      flashButtonAdded(addBtn);
      return;
    }

    if (USE_URL_CARRY) {
      const link = e.target.closest("a[href]");
      if (link) {
        const state = getState();
        if (state.updatedAt) {
          const raw = link.getAttribute("href");
          const next = buildLinkWithCart(raw, state);
          if (next !== raw) link.setAttribute("href", next);
        }
      }
    }
  });

  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEY) {
      memoryState = null;
      updateCartCount();
      syncInternalLinks();
      document.dispatchEvent(new CustomEvent("mooni:cartchange", { detail: { cart: getCart() } }));
    }
  });

  window.addEventListener("pageshow", function () {
    memoryState = null;
    updateCartCount();
    syncInternalLinks();
    document.dispatchEvent(new CustomEvent("mooni:cartchange", { detail: { cart: getCart() } }));
  });

  function bootstrapState() {
    const state = getState();
    if (state.updatedAt) {
      writeLocalState(state);
      writeWindowState(state);
    }
    updateCartCount();
    syncInternalLinks();
  }

  window.MOONI_getCart = getCart;
  window.MOONI_addToCart = addToCart;
  window.MOONI_updateQty = updateQty;
  window.MOONI_removeFromCart = removeFromCart;
  window.MOONI_clearCart = clearCart;
  window.MOONI_cartCount = cartCount;
  window.MOONI_updateCartCount = updateCartCount;
  window.MOONI_flashButtonAdded = flashButtonAdded;
  window.MOONI_syncInternalLinks = syncInternalLinks;

  if (document.readyState !== "loading") bootstrapState();
  else document.addEventListener("DOMContentLoaded", bootstrapState);
})();
