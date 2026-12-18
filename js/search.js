/* ==========================================================
   search.js - product search used by the header search overlay
   AND by the catalogue page.

   searchProducts("samsung") -> matching products (best first)
   Matches product name, brand, category names and tags.
   ========================================================== */

function normalizeText(s) {
  return String(s || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function productHaystack(p) {
  const cats = (p.categories || []).map(function (id) {
    const c = CATEGORIES.find(function (x) { return x.id === id; });
    return c ? c.label + " " + id : id;
  }).join(" ");
  return normalizeText([p.name, p.brand, cats, (p.tags || []).join(" ")].join(" "));
}

function searchProducts(query, list) {
  const items = list || PRODUCTS;
  const words = normalizeText(query).split(" ").filter(Boolean);
  if (!words.length) return items.slice();
  const scored = [];
  items.forEach(function (p) {
    const hay = productHaystack(p);
    const name = normalizeText(p.name);
    let score = 0;
    const ok = words.every(function (w) {
      if (!hay.includes(w)) return false;
      score += name.includes(w) ? 3 : 1;
      if (normalizeText(p.brand) === w) score += 2;
      return true;
    });
    if (ok) scored.push({ p: p, score: score });
  });
  scored.sort(function (a, b) { return b.score - a.score; });
  return scored.map(function (s) { return s.p; });
}

/* ---------- header search overlay ---------- */
const SearchUI = {
  overlay: null, input: null, body: null, lastFocus: null,

  mount: function () {
    const wrap = document.createElement("div");
    wrap.className = "search-overlay";
    wrap.id = "search-overlay";
    wrap.innerHTML =
      '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Search products">' +
        '<form class="search-bar" role="search" id="search-form">' +
          icon("search", 22) +
          '<label class="sr-only" for="search-input">Search smartphones, brands or categories</label>' +
          '<input id="search-input" type="search" placeholder="Search phones, brands, categories..." autocomplete="off" enterkeyhint="search">' +
          '<button type="button" class="icon-btn" id="search-close" aria-label="Close search">' + icon("x", 20) + "</button>" +
        "</form>" +
        '<div class="search-body" id="search-body" aria-live="polite"></div>' +
      "</div>";
    document.body.appendChild(wrap);
    this.overlay = wrap;
    this.input = wrap.querySelector("#search-input");
    this.body = wrap.querySelector("#search-body");

    const self = this;
    wrap.addEventListener("click", function (e) { if (e.target === wrap) self.close(); });
    wrap.querySelector("#search-close").addEventListener("click", function () { self.close(); });
    this.input.addEventListener("input", function () { self.render(self.input.value); });
    wrap.querySelector("#search-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const q = self.input.value.trim();
      if (q) window.location.href = "products.html?q=" + encodeURIComponent(q);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && self.overlay.classList.contains("is-open")) self.close();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); self.open(); }
      // basic focus trap
      if (e.key === "Tab" && self.overlay.classList.contains("is-open")) {
        const f = wrap.querySelectorAll("input, button, a[href]");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    this.render("");
  },

  open: function () {
    this.lastFocus = document.activeElement;
    this.overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    this.input.focus();
  },

  close: function () {
    this.overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
  },

  render: function (q) {
    q = q.trim();
    if (!q) {
      this.body.innerHTML =
        '<p class="search-label">Popular brands</p><div class="chip-row">' +
        BRANDS.map(function (b) { return '<a class="chip" href="products.html?brand=' + encodeURIComponent(b) + '">' + b + "</a>"; }).join("") +
        '</div><p class="search-label" style="margin-top:20px">Categories</p><div class="chip-row">' +
        CATEGORIES.map(function (c) { return '<a class="chip" href="products.html?category=' + c.id + '">' + c.label + "</a>"; }).join("") +
        "</div>";
      return;
    }
    const results = searchProducts(q);
    if (!results.length) {
      this.body.innerHTML =
        '<div class="search-empty"><strong>No matches for "' + escapeHtml(q) + '"</strong>' +
        "<p>Try a brand like Samsung or Vivo, or a category like earbuds. You can also ask us directly.</p>" +
        '<a class="btn btn-wa btn-sm" href="' + waLink("Hello TAMIL NADU MOBILES, I am looking for " + q + ". Please share availability.") + '" target="_blank" rel="noopener">' +
        icon("message-circle", 16) + " Ask on WhatsApp</a></div>";
      return;
    }
    const top = results.slice(0, 6);
    this.body.innerHTML =
      '<p class="search-label">' + results.length + (results.length === 1 ? " result" : " results") + "</p>" +
      '<div class="search-results">' +
      top.map(function (p) {
        return '<a class="search-item" href="product-details.html?id=' + p.id + '">' +
          '<img src="' + p.images[0] + '" alt="" width="54" height="54" loading="lazy">' +
          "<div><strong>" + escapeHtml(p.name) + "</strong><span>" + escapeHtml(p.brand) + " &middot; " + escapeHtml(categoryLabel(p.categories[0])) + "</span></div></a>";
      }).join("") + "</div>" +
      '<p style="margin:14px 0 0"><a class="btn btn-outline btn-sm" href="products.html?q=' + encodeURIComponent(q) + '">View all results ' + icon("arrow-right", 16) + "</a></p>";
  }
};
