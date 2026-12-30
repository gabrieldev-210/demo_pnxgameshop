import { WHATSAPP } from "./config.js";

const formatPrice = (value) => `RD$ ${new Intl.NumberFormat("en-US").format(value)}`;

export function withMessage(base, message) {
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}text=${encodeURIComponent(message)}`;
}

export function buildProductMessage(product) {
  return [
    WHATSAPP.greeting,
    `Me interesa: ${product.name} (${formatPrice(product.price)} aprox.).`,
    "¿Lo tienen disponible?"
  ].join("\n");
}

export function buildOrderMessage(items, note = "") {
  const lines = items.map((product) => `• ${product.name} — ${formatPrice(product.price)}`);
  const total = items.reduce((sum, product) => sum + product.price, 0);

  const parts = [
    WHATSAPP.greeting,
    WHATSAPP.orderIntro,
    "",
    ...lines,
    "",
    `Total aproximado: ${formatPrice(total)}`
  ];

  const cleanNote = note.trim();
  if (cleanNote) {
    parts.push("", `Nota: ${cleanNote}`);
  }

  parts.push("", WHATSAPP.orderOutro);
  return parts.join("\n");
}

export function productWhatsAppUrl(product) {
  return withMessage(WHATSAPP.ventasBase, buildProductMessage(product));
}

export function orderWhatsAppUrl(items, note) {
  return withMessage(WHATSAPP.ventasBase, buildOrderMessage(items, note));
}

export function openWhatsApp(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}
