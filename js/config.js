/* ==========================================================
   config.js - ALL business details live here.
   The shop owner / developer only needs to edit this file to
   update phone, WhatsApp, address, hours, map, social links,
   promo banner text and customer reviews.

   Anything left empty ("") is shown as a clearly marked
   placeholder on the website. Nothing here has been verified
   with the shop owner yet - see the README checklist.
   ========================================================== */
const SITE_CONFIG = {
  shopName: "TAMIL NADU MOBILES",
  shortTagline: "Smartphones & accessories",

  /* ---- Address (confirm the exact address + PIN code with the owner) ---- */
  address: {
    line1: "Kallai Main Road",
    area: "Sankarapuram",
    district: "Kallakurichi District",
    state: "Tamil Nadu",
    country: "India",
    pin: "" // e.g. "606401" - leave empty until verified
  },

  /* ---- Contact ---- */
  // WhatsApp number in INTERNATIONAL format, digits only. India example: "919876543210"
  // PLACEHOLDER: left empty until the owner gives the verified number.
  // While empty, WhatsApp buttons still open WhatsApp with the message pre-filled
  // (the visitor picks the chat), but they will NOT reach the shop.
  whatsappNumber: "",

  // Phone number for display + tel: links, e.g. "+91 98765 43210". Empty = placeholder shown.
  phone: "",

  /* ---- Map ---- */
  // Generic search link built from the address (not a verified pin). Replace with the
  // shop's real Google Maps "Share" link once available.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kallai+Main+Road+Sankarapuram+Kallakurichi+Tamil+Nadu",
  // Paste the "Embed a map" src URL from Google Maps here to show a live map on the contact page.
  mapsEmbedUrl: "",

  /* ---- Business hours (placeholders - confirm with owner) ---- */
  hoursConfirmed: false,
  hours: [
    { day: "Monday - Saturday", time: "To be confirmed" },
    { day: "Sunday", time: "To be confirmed" }
  ],

  /* ---- Social links: only add URLs that the owner has verified. Empty = hidden ---- */
  social: {
    instagram: "",
    facebook: "",
    youtube: ""
  },

  /* ---- Announcement bar (top of every page) ---- */
  announcement: {
    text: "New arrivals and special offers - ask us what is available today.",
    shortText: "New arrivals & offers - ask us on WhatsApp.",
    linkLabel: "Chat on WhatsApp"
  },

  /* ---- Promotional banner on the home page (editable) ---- */
  promo: {
    eyebrow: "Featured",
    title: "Upgrade Your Smartphone Experience.",
    text: "Browse smartphones, accessories, smartwatches and earbuds - then ask us about current offers on WhatsApp.",
    buttonLabel: "Explore Products",
    buttonLink: "products.html"
  },

  /* ---- Demo catalogue switch ----
     true  = shows "Demo catalogue" notices because products/prices in js/products.js are samples.
     Set to false ONLY after the owner has confirmed the real stock and prices. */
  demoCatalogue: true,

  /* ---- Customer reviews ----
     Add ONLY real, verified testimonials supplied by the owner, e.g.
     { name: "Customer name", text: "Their words.", source: "Google review" }
     While this list is empty the site shows a friendly 'coming soon' message. */
  reviews: [],

  /* ---- Pre-filled WhatsApp messages ---- */
  messages: {
    general: "Hello TAMIL NADU MOBILES, I would like to know more about your smartphones and offers.",
    product: function (name) {
      return "Hello TAMIL NADU MOBILES, I am interested in " + name + ". Please share the price and availability.";
    }
  }
};

/* ---------- helpers built on the config (used across all pages) ---------- */
function whatsappDigits() {
  return String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
}

function isWhatsappConfigured() {
  return /^\d{10,15}$/.test(whatsappDigits());
}

/* Official WhatsApp click-to-chat format: https://wa.me/<number>?text=<message> */
function waLink(message) {
  const text = encodeURIComponent(message || SITE_CONFIG.messages.general);
  const num = whatsappDigits();
  return "https://wa.me/" + (isWhatsappConfigured() ? num : "") + "?text=" + text;
}

function formatAddress(multiline) {
  const a = SITE_CONFIG.address;
  const parts = [a.line1, a.area, a.district, a.state + (a.pin ? " - " + a.pin : ""), a.country];
  return parts.join(multiline ? ",\n" : ", ");
}
