import { BRAND, COPY, FEATURED, PERKS, PRODUCTS } from "./config.js";
import { productWhatsAppUrl } from "./whatsapp.js";

const BIND_TEXT = {
  "demo-notice": BRAND.demoNotice,
  tagline: BRAND.tagline,
  "location-short": BRAND.locationShort,
  address: BRAND.address,
  shipping: BRAND.shipping,
  "hours-note": BRAND.hoursNote,
  "catalog-note": COPY.catalogNote,
  disclaimer: COPY.catalogDisclaimer,
  "note-label": COPY.noteLabel,
  "selection-hint": COPY.selectionHint,
  "ventas-phone": BRAND.phones.ventasDisplay,
  "soporte-phone": BRAND.phones.soporteDisplay,
  "tienda-phone": BRAND.phones.tiendaDisplay
};

const BIND_HREF = {
  "ventas-link": BRAND.links.whatsappVentas,
  "soporte-link": BRAND.links.whatsappSoporte,
  "tienda-link": `tel:+${BRAND.phones.tienda}`,
  "instagram-link": BRAND.links.instagram,
  "facebook-link": BRAND.links.facebook,
  "tiktok-link": BRAND.links.tiktok,
  "youtube-link": BRAND.links.youtube,
  "maps-link": BRAND.links.maps,
  "linkfly-link": BRAND.links.linkfly
};

const formatMoney = (value) => `RD$${new Intl.NumberFormat("en-US").format(value)}`;

export function hydrateBrand() {
  document.querySelectorAll("[data-bind]").forEach((node) => {
    const value = BIND_TEXT[node.dataset.bind];
    if (value) node.textContent = value;
  });
  document.querySelectorAll("[data-bind-href]").forEach((node) => {
    const value = BIND_HREF[node.dataset.bindHref];
    if (value) node.href = value;
  });
}

export function renderPerks(target) {
  if (!target) return;
  target.replaceChildren(
    ...PERKS.map((perk) => {
      const card = document.createElement("article");
      card.className = "perk";

      const accent = document.createElement("span");
      accent.className = "perk__accent";
      accent.setAttribute("aria-hidden", "true");

      const body = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "perk__title";
      title.textContent = perk.title;
      const text = document.createElement("p");
      text.className = "perk__text";
      text.textContent = perk.text;

      body.append(title, text);
      card.append(accent, body);
      return card;
    })
  );
}

export function renderFeatured(target) {
  if (!target) return;
  const items = FEATURED.map((id) => PRODUCTS.find((product) => product.id === id)).filter(Boolean);

  target.replaceChildren(
    ...items.map((product) => {
      const link = document.createElement("a");
      link.className = "featured-item";
      link.href = productWhatsAppUrl(product);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Consultar ${product.name} por WhatsApp`);

      const thumb = document.createElement("img");
      thumb.className = "featured-item__image";
      thumb.src = product.image;
      thumb.alt = "";
      thumb.width = 52;
      thumb.height = 40;

      const info = document.createElement("span");
      info.className = "featured-item__info";
      info.append(
        Object.assign(document.createElement("span"), {
          className: "featured-item__name",
          textContent: product.name
        }),
        Object.assign(document.createElement("span"), {
          className: "featured-item__price",
          textContent: `≈ ${formatMoney(product.price)}`
        })
      );

      link.append(thumb, info);
      return link;
    })
  );
}

export function initNavigation() {
  const toggle = document.querySelector("#nav-toggle");
  const header = document.querySelector(".site-header");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !header || !nav) return;

  const close = () => {
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const willOpen = !header.classList.contains("is-open");
    header.classList.toggle("is-open", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-scrolled", window.scrollY > 12),
    { passive: true }
  );
}
