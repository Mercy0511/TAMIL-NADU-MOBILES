/* ==========================================================
   script.js - shared behaviour for every page
   - builds the announcement bar, header, mobile menu, footer,
     floating WhatsApp button and search overlay (one place = consistent)
   - theme toggle (saved in localStorage)
   - sticky header effect, mobile menu, scroll reveal
   - page initialisers: home, about, contact (products pages use products.js)

   Script order on every page:
   config.js -> icons.js -> products.js -> search.js -> script.js
   ========================================================== */

const NAV_ITEMS = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "Products", href: "products.html", page: "products" },
  { label: "Brands", href: "index.html#brands", page: "" },
  { label: "About Us", href: "about.html", page: "about" },
  { label: "Contact", href: "contact.html", page: "contact" }
];

const PAGE = document.body.dataset.page || "";

/* ---------- theme ---------- */
function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme, animate) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transition");
    window.setTimeout(function () { root.classList.remove("theme-transition"); }, 450);
  }
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("tnm-theme", theme); } catch (e) { /* storage blocked */ }
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

/* ---------- contact helpers (placeholders are clearly marked) ---------- */
function phoneHtml() {
  const ph = (SITE_CONFIG.phone || "").trim();
  if (ph) return '<a href="tel:' + ph.replace(/[^\d+]/g, "") + '">' + escapeHtml(ph) + "</a>";
  return '<span class="placeholder-text" title="Placeholder - add the verified number in js/config.js">+91 XXXXX XXXXX (placeholder)</span>';
}

function socialLinksHtml() {
  const s = SITE_CONFIG.social || {};
  const names = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" };
  return Object.keys(names).filter(function (k) { return s[k]; }).map(function (k) {
    return '<li><a href="' + escapeHtml(s[k]) + '" target="_blank" rel="noopener">' + names[k] + "</a></li>";
  }).join("");
}

/* ---------- layout: announcement + header + footer ---------- */
function headerHtml() {
  const ann = SITE_CONFIG.announcement;
  const links = NAV_ITEMS.map(function (n) {
    return '<a href="' + n.href + '"' + (n.page && n.page === PAGE ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
  }).join("");
  const mlinks = NAV_ITEMS.map(function (n) {
    return '<a class="m-link" href="' + n.href + '"' + (n.page && n.page === PAGE ? ' aria-current="page"' : "") + ">" + n.label + icon("arrow-right", 18) + "</a>";
  }).join("");

  return (
    '<a class="skip-link" href="#main">Skip to content</a>' +
    '<div class="announcement"><div class="container">' +
      '<span class="announcement-dot" aria-hidden="true"></span>' +
      '<span><span class="ann-long">' + escapeHtml(ann.text) + '</span><span class="ann-short"></span></span>' +
      '<a href="' + waLink() + '" target="_blank" rel="noopener">' + escapeHtml(ann.linkLabel) + icon("arrow-up-right", 14) + "</a>" +
    "</div></div>" +
    '<header class="site-header" id="site-header"><div class="container header-inner">' +
      '<a class="logo" href="index.html" aria-label="' + SITE_CONFIG.shopName + ' - home">' +
        '<span class="logo-mark">' + icon("smartphone", 22) + "</span>" +
        '<span class="logo-text">TAMIL NADU MOBILES<small>Sankarapuram</small></span>' +
      "</a>" +
      '<nav class="nav" aria-label="Main navigation">' + links + "</nav>" +
      '<div class="header-actions">' +
        '<button type="button" class="icon-btn" id="search-open" aria-label="Search products">' + icon("search", 20) + "</button>" +
        '<button type="button" class="icon-btn theme-toggle" id="theme-toggle" aria-label="Toggle dark mode" aria-pressed="false">' +
          '<span class="icon-moon">' + icon("moon", 20) + '</span><span class="icon-sun">' + icon("sun", 20) + "</span></button>" +
        '<a class="btn btn-wa btn-sm" href="' + waLink() + '" target="_blank" rel="noopener" aria-label="Enquire on WhatsApp">' + icon("message-circle", 18) + '<span class="label">WhatsApp</span></a>' +
        '<button type="button" class="icon-btn nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">' +
          '<span class="icon-open">' + icon("menu", 22) + '</span><span class="icon-close">' + icon("x", 22) + "</span></button>" +
      "</div>" +
    "</div></header>" +
    '<div class="mobile-menu" id="mobile-menu"><nav aria-label="Mobile navigation">' + mlinks + "</nav>" +
      '<a class="btn btn-wa btn-block" href="' + waLink() + '" target="_blank" rel="noopener">' + icon("message-circle", 18) + " Chat on WhatsApp</a></div>"
  );
}

function footerHtml() {
  const cats = CATEGORIES.map(function (c) { return '<li><a href="products.html?category=' + c.id + '">' + c.label + "</a></li>"; }).join("");
  const nav = [["Home", "index.html"], ["Products", "products.html"], ["Brands", "index.html#brands"], ["About Us", "about.html"], ["Contact", "contact.html"]]
    .map(function (n) { return '<li><a href="' + n[1] + '">' + n[0] + "</a></li>"; }).join("");
  const social = socialLinksHtml();
  return (
    '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        "<div>" +
          '<a class="logo" href="index.html"><span class="logo-mark">' + icon("smartphone", 22) + '</span><span class="logo-text">TAMIL NADU MOBILES<small>Sankarapuram</small></span></a>' +
          '<p class="footer-about">A local mobile retail store on Kallai Main Road, Sankarapuram, Kallakurichi District, Tamil Nadu.</p>' +
          (social ? '<ul class="footer-links" style="margin-top:16px;grid-auto-flow:column;justify-content:start;gap:18px">' + social + "</ul>" : "") +
        "</div>" +
        "<div><h3>Quick links</h3><ul class=\"footer-links\">" + nav + "</ul></div>" +
        "<div><h3>Categories</h3><ul class=\"footer-links\">" + cats + "</ul></div>" +
        "<div><h3>Visit &amp; contact</h3><ul class=\"footer-contact\">" +
          "<li>" + icon("map-pin", 18) + "<span>" + escapeHtml(formatAddress(false)) + '<br><a href="' + escapeHtml(SITE_CONFIG.mapsUrl) + '" target="_blank" rel="noopener">View on Google Maps</a></span></li>' +
          "<li>" + icon("message-circle", 18) + '<a href="' + waLink() + '" target="_blank" rel="noopener">Chat on WhatsApp</a></li>' +
          "<li>" + icon("phone", 18) + "<span>" + phoneHtml() + "</span></li>" +
        "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom"><span>&copy; <span id="year">2026</span> ' + SITE_CONFIG.shopName + ". All rights reserved.</span>" +
        "<span>" + (SITE_CONFIG.demoCatalogue ? "Demo catalogue: sample products and prices. " : "") + "Product images are illustrations. Online ordering and payment are not available.</span></div>" +
    "</div></footer>" +
    '<a class="wa-float" href="' + waLink() + '" target="_blank" rel="noopener" aria-label="Chat with TAMIL NADU MOBILES on WhatsApp">' + icon("message-circle", 28) + "</a>"
  );
}

function mountLayout() {
  const h = document.getElementById("site-header-mount");
  const f = document.getElementById("site-footer-mount");
  if (h) h.innerHTML = headerHtml();
  if (f) f.innerHTML = footerHtml();
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  // short announcement text for phones (the long one is hidden in CSS)
  const short = document.querySelector(".ann-short");
  if (short) short.textContent = SITE_CONFIG.announcement.shortText;
}

function initHeader() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!header) return;

  const onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 12); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    if (open) menu.style.setProperty("--menu-top", header.getBoundingClientRect().bottom + "px");
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });
  window.matchMedia("(min-width: 901px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });

  document.getElementById("theme-toggle").addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
  });
  applyTheme(currentTheme(), false); // sync aria state

  SearchUI.mount();
  document.getElementById("search-open").addEventListener("click", function () { SearchUI.open(); });
  document.querySelectorAll("[data-open-search]").forEach(function (b) { b.addEventListener("click", function () { SearchUI.open(); }); });
}

/* ---------- scroll reveal ---------- */
let revealObserver = null;
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-visible"); }); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  items.forEach(function (el, i) {
    if (!el.dataset.revealSet) { el.style.setProperty("--delay", (i % 4) * 0.07 + "s"); el.dataset.revealSet = "1"; }
    revealObserver.observe(el);
  });
}

/* ---------- shared renderers ---------- */
function renderCategories() {
  const grid = document.getElementById("category-grid");
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(function (c) {
    return '<a class="cat-card reveal" href="products.html?category=' + c.id + '">' +
      '<div class="cat-media"><img src="' + c.image + '" alt="' + c.label + ' (illustration)" width="600" height="420" loading="lazy" decoding="async"></div>' +
      '<div class="cat-info"><div><h3>' + c.label + "</h3><p>" + c.desc + '</p></div><span class="cat-arrow">' + icon("arrow-right", 18) + "</span></div></a>";
  }).join("");
}

function renderBrands() {
  const grid = document.getElementById("brand-grid");
  if (!grid) return;
  grid.innerHTML = BRANDS.map(function (b) {
    return '<a class="brand-tile reveal" href="products.html?brand=' + encodeURIComponent(b) + '" aria-label="Browse ' + b + ' products">' + b + "</a>";
  }).join("");
}

function renderReviews() {
  const root = document.getElementById("reviews-root");
  if (!root) return;
  const list = SITE_CONFIG.reviews || [];
  if (list.length) {
    root.innerHTML = '<div class="grid review-grid">' + list.map(function (r) {
      return '<figure class="card review-card reveal" style="margin:0">' + icon("quote", 28) +
        "<blockquote style=\"margin:0\">" + escapeHtml(r.text) + "</blockquote>" +
        "<footer>" + escapeHtml(r.name) + (r.source ? ' <span style="color:var(--text-muted);font-weight:400">&middot; ' + escapeHtml(r.source) + "</span>" : "") + "</footer></figure>";
    }).join("") + "</div>";
    return;
  }
  root.innerHTML =
    '<div class="review-empty reveal"><div class="ico">' + icon("quote", 26) + "</div>" +
    "<h3>Customer reviews are coming soon</h3>" +
    "<p>Verified testimonials from our customers will be shown here once they are shared with us.</p>" +
    '<a class="btn btn-outline btn-sm" href="' + waLink("Hello TAMIL NADU MOBILES, I would like to share my feedback about my visit.") + '" target="_blank" rel="noopener">' +
    icon("message-circle", 16) + " Share your feedback on WhatsApp</a></div>";
}

function renderPromo() {
  const p = SITE_CONFIG.promo;
  const set = function (sel, val) { const el = document.querySelector(sel); if (el) el.textContent = val; };
  set("[data-promo=eyebrow]", p.eyebrow);
  set("[data-promo=title]", p.title);
  set("[data-promo=text]", p.text);
  set("[data-promo=button] .t", p.buttonLabel);
  const b = document.querySelector("[data-promo=button]");
  if (b) b.setAttribute("href", p.buttonLink);
}

/* wires every element that carries data-wa / data-wa-msg to the WhatsApp link */
function wireWhatsappLinks() {
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.setAttribute("href", waLink(a.dataset.waMsg || ""));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });
}

/* ---------- page initialisers ---------- */
function initHome() {
  renderCategories();
  renderFeatured();
  renderBrands();
  renderReviews();
  renderPromo();
  const addr = document.getElementById("intro-address");
  if (addr) addr.textContent = formatAddress(false);
  const map = document.getElementById("intro-map");
  if (map) map.href = SITE_CONFIG.mapsUrl;
}

function initAbout() {
  const list = document.getElementById("about-categories");
  if (list) list.innerHTML = CATEGORIES.map(function (c) {
    return '<li class="chip">' + icon(c.icon, 16) + " " + c.label + "</li>";
  }).join("");
  const addr = document.getElementById("about-address");
  if (addr) addr.textContent = formatAddress(false);
  const map = document.getElementById("about-map");
  if (map) map.href = SITE_CONFIG.mapsUrl;
}

function initContact() {
  const set = function (id, html) { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  set("c-address", escapeHtml(formatAddress(false)));
  set("c-phone", phoneHtml());
  set("c-hours", SITE_CONFIG.hours.map(function (h) {
    return "<tr><td>" + escapeHtml(h.day) + "</td><td>" + escapeHtml(h.time) + "</td></tr>";
  }).join(""));
  const hn = document.getElementById("c-hours-note");
  if (hn) hn.hidden = !!SITE_CONFIG.hoursConfirmed;
  const mapLink = document.getElementById("c-map-link");
  if (mapLink) mapLink.href = SITE_CONFIG.mapsUrl;
  const mapLink2 = document.getElementById("c-map-link-2");
  if (mapLink2) mapLink2.href = SITE_CONFIG.mapsUrl;

  const mapBox = document.getElementById("map-box");
  if (mapBox && SITE_CONFIG.mapsEmbedUrl) {
    mapBox.className = "";
    mapBox.innerHTML = '<iframe title="Map showing TAMIL NADU MOBILES" src="' + escapeHtml(SITE_CONFIG.mapsEmbedUrl) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  }

  const waNote = document.getElementById("wa-setup-note");
  if (waNote) waNote.hidden = isWhatsappConfigured();

  /* ----- form validation + WhatsApp submission ----- */
  const form = document.getElementById("contact-form");
  if (!form) return;
  const f = { name: form.querySelector("[name=name]"), phone: form.querySelector("[name=phone]"), message: form.querySelector("[name=message]") };
  const status = document.getElementById("form-status");

  function cleanPhone(v) {
    let d = String(v).replace(/[\s\-()]/g, "");
    if (d.indexOf("+91") === 0) d = d.slice(3);
    else if (d.indexOf("91") === 0 && d.length === 12) d = d.slice(2);
    else if (d.charAt(0) === "0" && d.length === 11) d = d.slice(1);
    return d;
  }

  const rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."; },
    phone: function (v) { return /^[6-9]\d{9}$/.test(cleanPhone(v)) ? "" : "Enter a valid 10-digit Indian mobile number."; },
    message: function (v) { return v.trim().length >= 10 ? "" : "Please write a short message (at least 10 characters)."; }
  };

  function check(key) {
    const msg = rules[key](f[key].value);
    document.getElementById("err-" + key).textContent = msg;
    f[key].setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  Object.keys(f).forEach(function (k) {
    f[k].addEventListener("blur", function () { check(k); });
    f[k].addEventListener("input", function () { if (f[k].getAttribute("aria-invalid") === "true") check(k); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    const results = Object.keys(f).map(function (k) { return [k, check(k)]; });
    const bad = results.find(function (r) { return !r[1]; });
    if (bad) { f[bad[0]].focus(); return; }

    const text = "Hello TAMIL NADU MOBILES,\nMy name is " + f.name.value.trim() + ".\nMy phone number is " + cleanPhone(f.phone.value) + ".\n\n" + f.message.value.trim();
    window.open(waLink(text), "_blank", "noopener");
    status.textContent = isWhatsappConfigured()
      ? "WhatsApp is opening with your message. It is only sent once you press Send in WhatsApp."
      : "WhatsApp is opening with your message. The shop's WhatsApp number has not been set up yet, so please choose the shop's chat manually.";
  });
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
  mountLayout();
  initHeader();
  hydrateIcons();
  wireWhatsappLinks();

  if (PAGE === "home") initHome();
  if (PAGE === "products") initCatalogue();
  if (PAGE === "details") renderDetails();
  if (PAGE === "about") initAbout();
  if (PAGE === "contact") initContact();

  hydrateIcons();
  wireWhatsappLinks();
  observeReveals();
});
