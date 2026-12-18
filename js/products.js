/* ==========================================================
   products.js - catalogue data + product rendering

   !!! DEMO CONTENT !!!
   Every product, price, offer and specification below is SAMPLE
   data used to demonstrate the website. None of it has been
   confirmed with TAMIL NADU MOBILES. Before going live the owner
   must confirm real stock, prices and specs.

   How to edit a product:
   - price:        number in rupees. Set priceVerified: true once confirmed
                   (the "Demo price" label disappears automatically).
   - availability: null (default = "please ask") | "in-stock" | "out-of-stock"
                   Only set this when the shop has confirmed it.
   - offer:        text for the offer badge, or "" for none.
   - images:       first image is the card photo, others fill the gallery.
   ========================================================== */

const BRANDS = ["Apple", "Samsung", "OnePlus", "Vivo", "Oppo", "Redmi", "Realme", "Motorola"];

const CATEGORIES = [
  { id: "smartphones", label: "Smartphones", desc: "All smartphone brands", image: "images/categories/smartphones.svg", icon: "smartphone" },
  { id: "premium", label: "Premium Phones", desc: "Flagship experiences", image: "images/categories/premium.svg", icon: "gem" },
  { id: "budget", label: "Budget Phones", desc: "Great value picks", image: "images/categories/budget.svg", icon: "wallet" },
  { id: "accessories", label: "Mobile Accessories", desc: "Chargers, cases & more", image: "images/categories/accessories.svg", icon: "plug-zap" },
  { id: "smartwatches", label: "Smartwatches", desc: "Wear your day", image: "images/categories/smartwatches.svg", icon: "watch" },
  { id: "audio", label: "Audio & Earbuds", desc: "Earbuds & headphones", image: "images/categories/audio.svg", icon: "headphones" }
];

const PRICE_RANGES = [
  { id: "0-15000", label: "Under \u20B915,000", min: 0, max: 15000 },
  { id: "15000-30000", label: "\u20B915,000 - \u20B930,000", min: 15000, max: 30000 },
  { id: "30000-60000", label: "\u20B930,000 - \u20B960,000", min: 30000, max: 60000 },
  { id: "60000-", label: "Above \u20B960,000", min: 60000, max: Infinity }
];

function P(id, brand, name, categories, price, extra, specs, blurb) {
  const imgs = ["images/products/" + id + ".svg"];
  if (extra.back) imgs.push("images/products/" + id + "-back.svg");
  return {
    id: id, brand: brand, name: name, categories: categories, price: price,
    priceVerified: false, availability: null,
    isNew: !!extra.isNew, offer: extra.offer || "", featured: !!extra.featured, tags: extra.tags || [],
    images: imgs, specs: specs, description: blurb
  };
}

const ASK = " Ask us on WhatsApp for current colours, storage options, price and availability.";

const PRODUCTS = [
  P("iphone-16", "Apple", "Apple iPhone 16", ["smartphones", "premium"], 79900,
    { isNew: true, featured: true, back: true, tags: ["iphone", "ios"] },
    [["Display", "6.1-inch Super Retina XDR OLED"], ["Chip", "Apple A18"], ["Camera", "48 MP main + 12 MP ultra-wide"], ["Battery", "Up to 22 hours video playback (Apple claim)"], ["Storage", "128 GB / 256 GB / 512 GB options"]],
    "A modern iPhone with a bright OLED display and a capable dual-camera system." + ASK),
  P("iphone-15", "Apple", "Apple iPhone 15", ["smartphones", "premium"], 59900,
    { back: true, tags: ["iphone", "ios"] },
    [["Display", "6.1-inch Super Retina XDR OLED"], ["Chip", "Apple A16 Bionic"], ["Camera", "48 MP main + 12 MP ultra-wide"], ["Battery", "Up to 20 hours video playback (Apple claim)"], ["Port", "USB-C"]],
    "A well-rounded iPhone with USB-C and a high-resolution main camera." + ASK),
  P("galaxy-s24", "Samsung", "Samsung Galaxy S24", ["smartphones", "premium"], 64999,
    { isNew: true, featured: true, offer: "Sample offer", back: true, tags: ["galaxy", "android"] },
    [["Display", "6.2-inch Dynamic AMOLED 2X, 120 Hz"], ["Processor", "Flagship Samsung chipset (varies by region)"], ["Camera", "50 MP + 12 MP + 10 MP"], ["Battery", "4000 mAh"], ["Storage", "Multiple options"]],
    "Samsung's compact flagship with a smooth 120 Hz AMOLED display and a versatile triple camera." + ASK),
  P("galaxy-a35", "Samsung", "Samsung Galaxy A35 5G", ["smartphones"], 27999,
    { back: true, tags: ["galaxy", "android", "5g"] },
    [["Display", "6.6-inch Super AMOLED, 120 Hz"], ["Processor", "Exynos 1380"], ["Camera", "50 MP + 8 MP + 5 MP"], ["Battery", "5000 mAh"], ["Network", "5G"]],
    "A mid-range Galaxy with a vivid AMOLED screen and a large battery." + ASK),
  P("oneplus-12r", "OnePlus", "OnePlus 12R", ["smartphones", "premium"], 39999,
    { isNew: true, featured: true, back: true, tags: ["android", "5g"] },
    [["Display", "6.78-inch LTPO AMOLED, 120 Hz"], ["Processor", "Snapdragon 8 Gen 2"], ["Camera", "50 MP + 8 MP + 2 MP"], ["Battery", "5500 mAh"], ["Network", "5G"]],
    "A performance-focused phone with a big battery and a fast, fluid display." + ASK),
  P("oneplus-nord-ce4", "OnePlus", "OnePlus Nord CE4", ["smartphones"], 24999,
    { back: true, tags: ["nord", "android", "5g"] },
    [["Display", "6.7-inch AMOLED, 120 Hz"], ["Processor", "Snapdragon 7 Gen 3"], ["Camera", "50 MP + 8 MP"], ["Battery", "5500 mAh"], ["Network", "5G"]],
    "An everyday 5G phone with a smooth AMOLED screen and long battery life." + ASK),
  P("vivo-v40", "Vivo", "Vivo V40", ["smartphones"], 34999,
    { featured: true, offer: "Sample offer", back: true, tags: ["android", "5g", "camera"] },
    [["Display", "6.78-inch AMOLED, 120 Hz"], ["Processor", "Snapdragon 7 Gen 3"], ["Camera", "50 MP main + 50 MP ultra-wide"], ["Battery", "5500 mAh"], ["Network", "5G"]],
    "A camera-centric, slim phone aimed at photography and portraits." + ASK),
  P("vivo-t3x", "Vivo", "Vivo T3x 5G", ["smartphones", "budget"], 13499,
    { back: true, tags: ["android", "5g", "value"] },
    [["Display", "6.72-inch LCD, 120 Hz"], ["Processor", "Snapdragon 6 Gen 1"], ["Camera", "50 MP + 2 MP"], ["Battery", "6000 mAh"], ["Network", "5G"]],
    "A value-focused 5G phone with a very large battery." + ASK),
  P("oppo-reno12", "Oppo", "Oppo Reno12", ["smartphones"], 32999,
    { featured: true, back: true, tags: ["android", "5g", "camera"] },
    [["Display", "6.7-inch AMOLED, 120 Hz"], ["Processor", "MediaTek Dimensity 7300 Energy"], ["Camera", "50 MP + 8 MP + 2 MP"], ["Battery", "5000 mAh"], ["Network", "5G"]],
    "A stylish mid-range phone designed around portrait photography." + ASK),
  P("redmi-note-13-pro", "Redmi", "Redmi Note 13 Pro", ["smartphones"], 24999,
    { isNew: true, featured: true, offer: "Sample offer", back: true, tags: ["xiaomi", "android", "camera"] },
    [["Display", "6.67-inch AMOLED, 120 Hz"], ["Processor", "Snapdragon 7s Gen 2"], ["Camera", "200 MP + 8 MP + 2 MP"], ["Battery", "5100 mAh"], ["Network", "5G"]],
    "A popular value-for-money phone with a high-resolution main camera." + ASK),
  P("redmi-13c", "Redmi", "Redmi 13C 5G", ["smartphones", "budget"], 9999,
    { back: true, tags: ["xiaomi", "android", "5g", "value"] },
    [["Display", "6.74-inch HD+ LCD, 90 Hz"], ["Processor", "MediaTek Dimensity 6100+"], ["Camera", "50 MP main"], ["Battery", "5000 mAh"], ["Network", "5G"]],
    "An entry-level 5G phone for everyday calling, browsing and video." + ASK),
  P("realme-12-pro", "Realme", "Realme 12 Pro", ["smartphones"], 25999,
    { featured: true, back: true, tags: ["android", "5g", "camera"] },
    [["Display", "6.7-inch AMOLED, 120 Hz"], ["Processor", "Snapdragon 6 Gen 1"], ["Camera", "50 MP + 32 MP periscope telephoto"], ["Battery", "5000 mAh"], ["Network", "5G"]],
    "A design-led phone with a telephoto lens for portraits and zoom shots." + ASK),
  P("motorola-edge-50", "Motorola", "Motorola Edge 50 Fusion", ["smartphones"], 22999,
    { isNew: true, featured: true, back: true, tags: ["moto", "android", "5g"] },
    [["Display", "6.7-inch pOLED, 144 Hz"], ["Processor", "Snapdragon 7s Gen 2"], ["Camera", "50 MP + 13 MP"], ["Battery", "5000 mAh"], ["Network", "5G"]],
    "A clean-software phone with a curved pOLED display." + ASK),
  P("motorola-g45", "Motorola", "Motorola g45 5G", ["smartphones", "budget"], 10999,
    { back: true, tags: ["moto", "android", "5g", "value"] },
    [["Display", "6.5-inch LCD, 120 Hz"], ["Processor", "Snapdragon 6s Gen 3"], ["Camera", "50 MP + 2 MP"], ["Battery", "5000 mAh"], ["Network", "5G"]],
    "A budget 5G phone with a smooth 120 Hz screen." + ASK),

  P("charger-33w", "Assorted", "Fast Charger (sample listing)", ["accessories"], 799, { tags: ["charger", "adapter", "cable"] },
    [["Type", "Wall charger + cable"], ["Compatibility", "Ask the shop for your phone model"], ["Brands", "Assorted - ask the shop"]],
    "Chargers and cables for different phones. Tell us your phone model and we can confirm what suits it."),
  P("phone-case", "Assorted", "Phone Case & Screen Guard (sample listing)", ["accessories"], 499, { tags: ["cover", "case", "tempered glass", "screen guard"] },
    [["Type", "Back cover / screen protector"], ["Compatibility", "Ask the shop for your phone model"], ["Brands", "Assorted - ask the shop"]],
    "Protective cases and screen guards. Share your phone model to check what is available."),
  P("smartwatch", "Assorted", "Smartwatch (sample listing)", ["smartwatches"], 2499, { isNew: true, tags: ["watch", "fitness", "band"] },
    [["Type", "Smartwatch / fitness band"], ["Compatibility", "Android and iOS - model dependent"], ["Brands", "Assorted - ask the shop"]],
    "Smartwatches and fitness bands. Ask us which models are currently available."),
  P("earbuds", "Assorted", "Wireless Earbuds (sample listing)", ["audio"], 1799, { offer: "Sample offer", tags: ["earphones", "tws", "bluetooth"] },
    [["Type", "True wireless earbuds"], ["Connectivity", "Bluetooth"], ["Brands", "Assorted - ask the shop"]],
    "Wireless earbuds for calls and music. Ask us about the current range."),
  P("headphones", "Assorted", "Over-ear Headphones (sample listing)", ["audio"], 2999, { tags: ["headset", "bluetooth", "wired"] },
    [["Type", "Over-ear headphones"], ["Connectivity", "Wired / Bluetooth - model dependent"], ["Brands", "Assorted - ask the shop"]],
    "Headphones for music, movies and calls. Ask us what is in stock.")
];

/* ---------- small helpers ---------- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function categoryLabel(id) {
  const c = CATEGORIES.find(function (x) { return x.id === id; });
  return c ? c.label : id;
}

function formatPrice(n) {
  return "\u20B9" + Number(n).toLocaleString("en-IN");
}

function priceNote(p) {
  return p.priceVerified ? "" : "Demo price";
}

function keySpecLine(p) {
  const s = p.specs.slice(0, 3).map(function (x) { return x[1]; });
  return s.join(" \u00B7 ");
}

function productCard(p) {
  const url = "product-details.html?id=" + encodeURIComponent(p.id);
  const badges =
    (p.isNew ? '<span class="badge badge-new">New</span>' : "") +
    (p.offer ? '<span class="badge badge-offer">' + escapeHtml(p.offer) + "</span>" : "");
  const demo = SITE_CONFIG.demoCatalogue ? '<span class="badge badge-demo product-demo">Demo</span>' : "";
  const note = priceNote(p);
  return (
    '<article class="product-card reveal">' +
      '<a class="product-media" href="' + url + '" aria-label="View details of ' + escapeHtml(p.name) + '">' +
        '<img src="' + p.images[0] + '" alt="' + escapeHtml(p.name) + ' (sample illustration)" width="600" height="600" loading="lazy" decoding="async">' +
      "</a>" +
      '<div class="product-badges">' + badges + "</div>" + demo +
      '<div class="product-body">' +
        '<span class="product-brand">' + escapeHtml(p.brand) + "</span>" +
        '<h3 class="product-name"><a href="' + url + '">' + escapeHtml(p.name) + "</a></h3>" +
        '<p class="product-meta">' + escapeHtml(keySpecLine(p)) + "</p>" +
        '<div class="price-row"><span class="price">' + formatPrice(p.price) + "</span>" +
          (note ? '<span class="price-note">' + note + "</span>" : "") + "</div>" +
        '<div class="product-actions">' +
          '<a class="btn btn-primary btn-sm" href="' + url + '">View Details</a>' +
          '<a class="btn btn-wa btn-sm" href="' + waLink(SITE_CONFIG.messages.product(p.name)) + '" target="_blank" rel="noopener" aria-label="Enquire about ' + escapeHtml(p.name) + ' on WhatsApp">' +
            icon("message-circle", 16) + "<span>Enquire</span></a>" +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

/* ---------- Home: featured products ---------- */
function renderFeatured() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;
  const items = PRODUCTS.filter(function (p) { return p.featured; });
  grid.innerHTML = items.map(productCard).join("");
}

/* ---------- Products page: search + filters + sort ---------- */
function initCatalogue() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const els = {
    q: document.getElementById("filter-q"),
    brand: document.getElementById("filter-brand"),
    price: document.getElementById("filter-price"),
    sort: document.getElementById("filter-sort"),
    news: document.getElementById("filter-new"),
    chips: document.getElementById("category-chips"),
    clear: document.getElementById("clear-filters"),
    count: document.getElementById("result-count"),
    empty: document.getElementById("empty-state"),
    emptyText: document.getElementById("empty-text"),
    emptyWa: document.getElementById("empty-wa")
  };

  // build brand + price options from data
  const brandsInData = BRANDS.concat(
    PRODUCTS.map(function (p) { return p.brand; }).filter(function (b, i, a) { return BRANDS.indexOf(b) === -1 && a.indexOf(b) === i; })
  );
  els.brand.innerHTML = '<option value="">All brands</option>' + brandsInData.map(function (b) { return '<option value="' + b + '">' + b + "</option>"; }).join("");
  els.price.innerHTML = '<option value="">Any price</option>' + PRICE_RANGES.map(function (r) { return '<option value="' + r.id + '">' + r.label + "</option>"; }).join("");
  els.chips.innerHTML = [{ id: "", label: "All" }].concat(CATEGORIES).map(function (c) {
    return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="false">' + c.label + "</button>";
  }).join("");

  const state = { category: "" };

  // read initial state from URL (?q=&brand=&category=&price=&sort=&new=1)
  const params = new URLSearchParams(window.location.search);
  els.q.value = params.get("q") || "";
  if (brandsInData.indexOf(params.get("brand")) > -1) els.brand.value = params.get("brand");
  if (PRICE_RANGES.some(function (r) { return r.id === params.get("price"); })) els.price.value = params.get("price");
  if (["asc", "desc"].indexOf(params.get("sort")) > -1) els.sort.value = params.get("sort");
  if (CATEGORIES.some(function (c) { return c.id === params.get("category"); })) state.category = params.get("category");
  els.news.setAttribute("aria-pressed", params.get("new") === "1" ? "true" : "false");

  function hasFilters() {
    return !!(els.q.value.trim() || els.brand.value || els.price.value || els.sort.value || state.category || els.news.getAttribute("aria-pressed") === "true");
  }

  function apply() {
    let list = searchProducts(els.q.value);
    if (els.brand.value) list = list.filter(function (p) { return p.brand === els.brand.value; });
    if (state.category) list = list.filter(function (p) { return p.categories.indexOf(state.category) > -1; });
    if (els.price.value) {
      const r = PRICE_RANGES.find(function (x) { return x.id === els.price.value; });
      list = list.filter(function (p) { return p.price >= r.min && p.price < r.max; });
    }
    if (els.news.getAttribute("aria-pressed") === "true") list = list.filter(function (p) { return p.isNew; });
    if (els.sort.value === "asc") list.sort(function (a, b) { return a.price - b.price; });
    if (els.sort.value === "desc") list.sort(function (a, b) { return b.price - a.price; });

    grid.innerHTML = list.map(productCard).join("");
    grid.hidden = list.length === 0;
    els.empty.hidden = list.length !== 0;
    els.count.textContent = list.length === PRODUCTS.length
      ? "Showing all " + list.length + " products"
      : "Showing " + list.length + " of " + PRODUCTS.length + " products";
    els.clear.disabled = !hasFilters();

    const q = els.q.value.trim();
    els.emptyWa.href = waLink("Hello TAMIL NADU MOBILES, I am looking for " + (q || "a product") + ". Please share availability.");
    els.emptyText.textContent = q
      ? 'We could not find anything matching "' + q + '" with the current filters. Try removing a filter, or ask us directly.'
      : "Nothing matches the current filters. Try removing a filter, or ask us directly.";

    els.chips.querySelectorAll(".chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.cat === state.category ? "true" : "false");
    });

    // keep the URL shareable
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (els.brand.value) next.set("brand", els.brand.value);
    if (state.category) next.set("category", state.category);
    if (els.price.value) next.set("price", els.price.value);
    if (els.sort.value) next.set("sort", els.sort.value);
    if (els.news.getAttribute("aria-pressed") === "true") next.set("new", "1");
    const qs = next.toString();
    try { history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "")); } catch (e) { /* file:// */ }

    if (window.observeReveals) observeReveals();
  }

  els.q.addEventListener("input", apply);
  els.brand.addEventListener("change", apply);
  els.price.addEventListener("change", apply);
  els.sort.addEventListener("change", apply);
  els.news.addEventListener("click", function () {
    els.news.setAttribute("aria-pressed", els.news.getAttribute("aria-pressed") === "true" ? "false" : "true");
    apply();
  });
  els.chips.addEventListener("click", function (e) {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.category = b.dataset.cat;
    apply();
  });
  const reset = function () {
    els.q.value = ""; els.brand.value = ""; els.price.value = ""; els.sort.value = "";
    els.news.setAttribute("aria-pressed", "false"); state.category = "";
    apply();
  };
  els.clear.addEventListener("click", reset);
  document.getElementById("empty-clear").addEventListener("click", reset);
  document.getElementById("filter-form").addEventListener("submit", function (e) { e.preventDefault(); });

  apply();
}

/* ---------- Product details page ---------- */
function renderDetails() {
  const root = document.getElementById("detail-root");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const p = PRODUCTS.find(function (x) { return x.id === id; });

  if (!p) {
    document.title = "Product not found | " + SITE_CONFIG.shopName;
    root.innerHTML =
      '<div class="empty-state"><div class="ico">' + icon("search", 28) + "</div><h2>We could not find that product</h2>" +
      "<p>The link may be old or the product may have been removed. Browse the full catalogue or ask us on WhatsApp.</p>" +
      '<div class="btn-row"><a class="btn btn-primary" href="products.html">Browse Products</a>' +
      '<a class="btn btn-wa" href="' + waLink() + '" target="_blank" rel="noopener">' + icon("message-circle", 18) + " Chat on WhatsApp</a></div></div>";
    return;
  }

  // page title + social meta
  document.title = p.name + " | " + SITE_CONFIG.shopName;
  const desc = p.name + " at " + SITE_CONFIG.shopName + ", Sankarapuram. Enquire on WhatsApp for price and availability.";
  [["meta[name=description]", desc], ["meta[property='og:title']", document.title], ["meta[property='og:description']", desc]].forEach(function (m) {
    const el = document.querySelector(m[0]);
    if (el) el.setAttribute("content", m[1]);
  });
  const crumb = document.getElementById("crumb-current");
  if (crumb) crumb.textContent = p.name;

  const note = priceNote(p);
  let avail;
  if (p.availability === "in-stock") avail = icon("check", 20) + "<div><strong>In stock</strong><br>Confirmed by the shop. Message us to reserve or ask about colours and storage.</div>";
  else if (p.availability === "out-of-stock") avail = icon("info", 20) + "<div><strong>Currently out of stock</strong><br>Message us to ask when it may be available.</div>";
  else avail = icon("info", 20) + "<div><strong>Availability not confirmed</strong><br>Send us a WhatsApp message and the shop will confirm the price and availability.</div>";

  const thumbs = p.images.length > 1
    ? '<div class="gallery-thumbs" role="group" aria-label="Product images">' + p.images.map(function (src, i) {
        return '<button type="button" class="thumb" data-src="' + src + '" aria-pressed="' + (i === 0) + '" aria-label="Show image ' + (i + 1) + '"><img src="' + src + '" alt="" width="84" height="84"></button>';
      }).join("") + "</div>"
    : "";

  root.innerHTML =
    '<div class="detail-grid">' +
      "<div>" +
        '<div class="gallery-main"><img id="gallery-main-img" src="' + p.images[0] + '" alt="' + escapeHtml(p.name) + ' (sample illustration)" width="600" height="600"></div>' + thumbs +
      "</div>" +
      '<div class="detail-info">' +
        '<span class="product-brand">' + escapeHtml(p.brand) + "</span>" +
        '<h1 style="font-size:clamp(1.8rem,3.6vw,2.6rem);margin-top:6px">' + escapeHtml(p.name) + "</h1>" +
        '<div class="detail-meta">' +
          (p.isNew ? '<span class="badge badge-new">New</span>' : "") +
          (p.offer ? '<span class="badge badge-offer">' + escapeHtml(p.offer) + "</span>" : "") +
          (SITE_CONFIG.demoCatalogue ? '<span class="badge badge-demo">Demo listing</span>' : "") +
          p.categories.map(function (c) { return '<a class="chip" href="products.html?category=' + c + '">' + escapeHtml(categoryLabel(c)) + "</a>"; }).join("") +
        "</div>" +
        '<div class="price-row"><span class="price">' + formatPrice(p.price) + "</span>" + (note ? '<span class="price-note">' + note + " - to be confirmed by the shop</span>" : "") + "</div>" +
        '<div class="availability">' + avail + "</div>" +
        "<p>" + escapeHtml(p.description) + "</p>" +
        '<div class="detail-cta">' +
          '<a class="btn btn-wa" href="' + waLink(SITE_CONFIG.messages.product(p.name)) + '" target="_blank" rel="noopener">' + icon("message-circle", 18) + " Enquire on WhatsApp</a>" +
          '<a class="btn btn-outline" href="products.html">' + icon("arrow-left", 18) + " All products</a>" +
        "</div>" +
        '<h2 style="font-size:1.2rem;margin-top:30px">Key specifications</h2>' +
        '<table class="spec-table"><tbody>' + p.specs.map(function (s) { return "<tr><th scope=\"row\">" + escapeHtml(s[0]) + "</th><td>" + escapeHtml(s[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
        (SITE_CONFIG.demoCatalogue ? '<div class="notice" style="margin-top:20px">' + icon("info", 18) + "<p>Sample specifications and illustration for demonstration. The shop will confirm the exact model details, price and stock.</p></div>" : "") +
      "</div>" +
    "</div>";

  // gallery thumbnails
  root.querySelectorAll(".thumb").forEach(function (t) {
    t.addEventListener("click", function () {
      document.getElementById("gallery-main-img").src = t.dataset.src;
      root.querySelectorAll(".thumb").forEach(function (o) { o.setAttribute("aria-pressed", o === t ? "true" : "false"); });
    });
  });

  // related products: same brand first, then shared categories
  const related = PRODUCTS.filter(function (x) { return x.id !== p.id; }).map(function (x) {
    let s = 0;
    if (x.brand === p.brand && p.brand !== "Assorted") s += 3;
    x.categories.forEach(function (c) { if (p.categories.indexOf(c) > -1) s += 1; });
    return { x: x, s: s };
  }).filter(function (r) { return r.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 4).map(function (r) { return r.x; });

  const relRoot = document.getElementById("related-grid");
  if (relRoot) relRoot.innerHTML = related.map(productCard).join("");
  const relSection = document.getElementById("related-section");
  if (relSection) relSection.hidden = related.length === 0;
  if (window.observeReveals) observeReveals();
}
