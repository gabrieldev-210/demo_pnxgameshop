import { initCatalog } from "./catalog.js";
import { hydrateBrand, initNavigation, renderPerks, renderFeatured } from "./ui.js";

hydrateBrand();
initNavigation();
renderPerks(document.querySelector("#perk-grid"));
renderFeatured(document.querySelector("#featured-list"));

initCatalog({
  chips: document.querySelector("#category-chips"),
  grid: document.querySelector("#product-grid"),
  bar: document.querySelector("#order-bar"),
  list: document.querySelector("#order-list"),
  note: document.querySelector("#order-note"),
  send: document.querySelector("#order-send"),
  clear: document.querySelector("#order-clear"),
  detail: document.querySelector("#order-detail"),
  detailToggle: document.querySelector("#order-detail-toggle"),
  summary: document.querySelector("#order-summary"),
  toast: document.querySelector("#toast")
});
