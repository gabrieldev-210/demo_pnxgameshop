import { CATEGORIES, PRODUCTS, COPY } from "./config.js";
import { orderWhatsAppUrl, productWhatsAppUrl } from "./whatsapp.js";

const STORAGE_KEY = "pnxgameshop:seleccion";
const validIds = new Set(PRODUCTS.map((product) => product.id));
const selected = new Set();
let activeCategory = "todo";
let refs = {};

const formatMoney = (value) => `RD$${new Intl.NumberFormat("en-US").format(value)}`;

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function loadSelection() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(stored)) {
      stored.forEach((id) => {
        if (validIds.has(id)) selected.add(id);
      });
    }
  } catch {
    // Sin almacenamiento disponible: la selección vive en memoria.
  }
}

function saveSelection() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...selected]));
  } catch {
    // Se ignora si el navegador bloquea localStorage.
  }
}

function selectedProducts() {
  return PRODUCTS.filter((product) => selected.has(product.id));
}

function categoryLabel(id) {
  return CATEGORIES.find((category) => category.id === id)?.label || id;
}

function createChips() {
  refs.chips.replaceChildren();
  CATEGORIES.forEach((category) => {
    const chip = createElement("button", "chip", category.label);
    chip.type = "button";
    chip.dataset.category = category.id;
    chip.setAttribute("aria-pressed", String(activeCategory === category.id));
    if (activeCategory === category.id) chip.classList.add("is-active");
    chip.addEventListener("click", () => {
      activeCategory = category.id;
      createChips();
      renderGrid();
    });
    refs.chips.appendChild(chip);
  });
}

function createCard(product) {
  const card = createElement("article", "product");
  card.dataset.category = product.category;

  const media = createElement("div", "product__media");
  const image = document.createElement("img");
  image.className = "product__image";
  image.src = product.image;
  image.alt = "";
  image.loading = "lazy";
  image.width = 96;
  image.height = 72;
  media.appendChild(image);
  if (product.tag) media.appendChild(createElement("span", "product__tag", product.tag));

  const body = createElement("div", "product__body");
  body.appendChild(createElement("span", "product__category", categoryLabel(product.category)));
  body.appendChild(createElement("h3", "product__name", product.name));
  body.appendChild(createElement("p", "product__price", `≈ ${formatMoney(product.price)}`));

  const actions = createElement("div", "product__actions");
  const isSelected = selected.has(product.id);
  const addButton = createElement("button", "btn btn--add", isSelected ? COPY.added : COPY.add);
  addButton.type = "button";
  addButton.classList.toggle("is-selected", isSelected);
  addButton.setAttribute("aria-pressed", String(isSelected));
  addButton.addEventListener("click", () => {
    if (selected.has(product.id)) {
      selected.delete(product.id);
    } else {
      selected.add(product.id);
    }
    saveSelection();
    renderGrid();
    renderSelection();
  });

  const consult = createElement("a", "product__consult", "↗");
  consult.href = productWhatsAppUrl(product);
  consult.target = "_blank";
  consult.rel = "noopener noreferrer";
  consult.setAttribute("aria-label", `${COPY.consult}: ${product.name}`);
  consult.title = COPY.consult;

  actions.append(addButton, consult);
  body.appendChild(actions);
  card.append(media, body);
  return card;
}

function renderGrid() {
  const visible =
    activeCategory === "todo"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  refs.grid.replaceChildren(...visible.map(createCard));
}

function updateOrderLink() {
  refs.send.href = orderWhatsAppUrl(selectedProducts(), refs.note.value);
}

function renderSelection() {
  const items = selectedProducts();
  if (items.length === 0) {
    refs.bar.hidden = true;
    refs.detail.hidden = true;
    refs.detailToggle.setAttribute("aria-expanded", "false");
    refs.detailToggle.textContent = COPY.detailClosed;
    return;
  }

  const total = items.reduce((sum, product) => sum + product.price, 0);
  const noun = items.length === 1 ? "producto" : "productos";
  refs.summary.textContent = `${items.length} ${noun} · ≈ ${formatMoney(total)}`;

  refs.list.replaceChildren(
    ...items.map(({ name, price }) => {
      const row = createElement("li", "order-list__item");
      row.append(
        createElement("span", "order-list__name", name),
        createElement("span", "order-list__price", `≈ ${formatMoney(price)}`)
      );
      return row;
    })
  );

  refs.bar.hidden = false;
  updateOrderLink();
}

export function initCatalog(elements) {
  refs = elements;
  loadSelection();
  createChips();
  renderGrid();
  renderSelection();

  refs.note.addEventListener("input", updateOrderLink);
  refs.detailToggle.addEventListener("click", () => {
    const willOpen = refs.detail.hidden;
    refs.detail.hidden = !willOpen;
    refs.detailToggle.setAttribute("aria-expanded", String(willOpen));
    refs.detailToggle.textContent = willOpen ? COPY.detailOpen : COPY.detailClosed;
  });
  refs.clear.addEventListener("click", () => {
    selected.clear();
    refs.note.value = "";
    saveSelection();
    renderGrid();
    renderSelection();
    refs.toast.textContent = "Selección limpiada";
    refs.toast.classList.add("is-visible");
    window.setTimeout(() => refs.toast.classList.remove("is-visible"), 2400);
  });
}
