/**
 * Configuración central de PNX Gameshop (propuesta de diseño).
 * Edita este archivo para cambiar teléfonos, enlaces, textos o el catálogo.
 * No hace falta tocar el HTML ni el CSS.
 */

export const BRAND = {
  name: "PNX Gameshop",
  displayName: "PNX GAMESHOP",
  demoNotice: "Propuesta de Gabriel Dev, no es la web oficial. Precios y productos de ejemplo",
  tagline: "La mejor experiencia para los jugadores",
  locationShort: "Calle San Pablo 3 · al lado de Unicaribe, Santo Domingo",
  address: "Calle San Pablo No. 3, al lado de Unicaribe (Plaza Universitaria Caribe), Distrito Nacional, Santo Domingo, República Dominicana",
  shipping: "Envíos a todo Santo Domingo · gratis a Coral Mall y gratis los martes (condiciones aplican)",
  hoursNote: "Horario de referencia: L–V y domingos · confirma horario actual por WhatsApp",
  phones: {
    ventas: "18093666606",
    ventasDisplay: "+1 (809) 366-6606",
    soporte: "18496539622",
    soporteDisplay: "+1 (849) 653-9622",
    tienda: "18093846595",
    tiendaDisplay: "+1 (809) 384-6595"
  },
  links: {
    instagram: "https://www.instagram.com/pnxgameshop/",
    facebook: "https://www.facebook.com/profile.php?id=61552857569617&mibextid=LQQJ4d",
    tiktok: "https://www.tiktok.com/@pnx.gameshop?_t=8qok4KBqka5&_r=1",
    youtube: "https://www.youtube.com/@pnxgameshop",
    maps: "https://www.google.com/maps?q=PNX+Gameshop,+Al+lado+de+la+universidad+unicaribe,+C.+San+Pablo+3,+Santo+Domingo&ftid=0x8ea563c672c79fb5:0xca2398f1352ace30&entry=gps&lucs=,94255448,94242601,94224825,94227247,94227248,94231188,47071704,47069508,94218641,94203019,47084304,94208458,94208447&g_ep=CAISEjI1LjA4LjAuNzI3OTM5NzI3MBgAINeCAyp1LDk0MjU1NDQ4LDk0MjQyNjAxLDk0MjI0ODI1LDk0MjI3MjQ3LDk0MjI3MjQ4LDk0MjMxMTg4LDQ3MDcxNzA0LDQ3MDY5NTA4LDk0MjE4NjQxLDk0MjAzMDE5LDQ3MDg0MzA0LDk0MjA4NDU4LDk0MjA4NDQ3QgJETw%3D%3D&skid=66841c6b-d4fb-4070-b741-ab37cece85e9&g_st=com.google.maps.preview.copy",
    whatsappVentas: "https://api.whatsapp.com/send?phone=18093666606&text=Hola%2C%20me%20interesa%20este%20articulo..",
    whatsappSoporte: "https://api.whatsapp.com/send?phone=18496539622",
    linkfly: "https://linkfly.to/60605j4z16H"
  }
};

export const WHATSAPP = {
  ventasBase: "https://api.whatsapp.com/send?phone=18093666606",
  soporteBase: "https://api.whatsapp.com/send?phone=18496539622",
  greeting: "¡Hola PNX Gameshop!",
  orderIntro: "Quiero consultar disponibilidad de estos productos:",
  orderOutro: "¿Me confirman disponibilidad, precio final y envío?"
};

export const CATEGORIES = [
  { id: "todo", label: "Todo" },
  { id: "consolas", label: "Consolas" },
  { id: "juegos", label: "Juegos" },
  { id: "accesorios", label: "Accesorios" },
  { id: "merch", label: "Merch" }
];

export const FEATURED = ["retro-pocket", "pro-controller", "neon-tee"];

/**
 * Catálogo de muestra: artículos genéricos relacionados con videojuegos
 * con precios aproximados en pesos dominicanos (RD$) e ilustraciones propias.
 * Reemplaza o amplía este arreglo con tus productos reales cuando quieras.
 */
export const PRODUCTS = [
  {
    id: "retro-pocket",
    name: "Consola portátil retro de bolsillo",
    category: "consolas",
    price: 4900,
    image: "./assets/img/products/retro-pocket.svg",
    tag: "Novedad"
  },
  {
    id: "mini-station",
    name: "Mini consola de sobremesa clásica",
    category: "consolas",
    price: 3800,
    image: "./assets/img/products/mini-station.svg",
    tag: ""
  },
  {
    id: "pro-controller",
    name: "Control inalámbrico edición Pro",
    category: "accesorios",
    price: 1850,
    image: "./assets/img/products/pro-controller.svg",
    tag: "Popular"
  },
  {
    id: "headset-71",
    name: "Auriculares gaming con sonido envolvente",
    category: "accesorios",
    price: 2600,
    image: "./assets/img/products/headset-71.svg",
    tag: ""
  },
  {
    id: "mechanical-keyboard",
    name: "Teclado mecánico compacto con luces",
    category: "accesorios",
    price: 2450,
    image: "./assets/img/products/mechanical-keyboard.svg",
    tag: ""
  },
  {
    id: "charge-dock",
    name: "Base de carga doble para controles",
    category: "accesorios",
    price: 1250,
    image: "./assets/img/products/charge-dock.svg",
    tag: ""
  },
  {
    id: "arcade-pass",
    name: "Pase digital de aventura arcade",
    category: "juegos",
    price: 1100,
    image: "./assets/img/products/arcade-pass.svg",
    tag: "Digital"
  },
  {
    id: "racing-deluxe",
    name: "Juego de carreras urbanas edición deluxe",
    category: "juegos",
    price: 2200,
    image: "./assets/img/products/racing-deluxe.svg",
    tag: ""
  },
  {
    id: "coop-bundle",
    name: "Paquete de juegos cooperativos para dos",
    category: "juegos",
    price: 1950,
    image: "./assets/img/products/coop-bundle.svg",
    tag: "Oferta"
  },
  {
    id: "gift-card",
    name: "Tarjeta de regalo gamer",
    category: "juegos",
    price: 1500,
    image: "./assets/img/products/gift-card.svg",
    tag: ""
  },
  {
    id: "neon-tee",
    name: "Camiseta gamer edición neón",
    category: "merch",
    price: 950,
    image: "./assets/img/products/neon-tee.svg",
    tag: "PNX"
  },
  {
    id: "console-keychain",
    name: "Llaveros de consolas clásicas",
    category: "merch",
    price: 350,
    image: "./assets/img/products/console-keychain.svg",
    tag: ""
  },
  {
    id: "play-mug",
    name: "Taza «Listo para jugar»",
    category: "merch",
    price: 600,
    image: "./assets/img/products/play-mug.svg",
    tag: ""
  },
  {
    id: "desk-mat",
    name: "Alfombrilla de escritorio gamer XL",
    category: "merch",
    price: 1100,
    image: "./assets/img/products/desk-mat.svg",
    tag: ""
  }
];

export const PERKS = [
  {
    title: "Tienda física en Santo Domingo",
    text: "Pasa a ver, probar y llevarte tu equipo al lado de Unicaribe, Calle San Pablo 3."
  },
  {
    title: "Envíos a todo Santo Domingo",
    text: "Entregas coordinadas por WhatsApp. Envíos gratis a Coral Mall y gratis los martes, con condiciones."
  },
  {
    title: "Soporte técnico 24/7",
    text: "Un canal directo para mantenimiento, dudas y acompañamiento con tu consola."
  },
  {
    title: "La mejor experiencia para los jugadores",
    text: "Asesoría cercana, preventas, ofertas y mercancía para armar tu setup."
  }
];

export const COPY = {
  catalogNote: "Precios aproximados de referencia en RD$ · selecciona lo que te interesa y envía tu pedido directo por WhatsApp.",
  selectionHint: "Revisa tu selección y envíala directo a WhatsApp.",
  detailOpen: "Ocultar detalle",
  detailClosed: "Ver detalle",
  sendShort: "Enviar",
  sendLong: "Enviar pedido por WhatsApp",
  noteLabel: "Nota para la tienda (opcional)",
  notePlaceholder: "Ej.: disponibilidad, color, forma de entrega...",
  clear: "Limpiar",
  added: "Agregado",
  add: "Agregar",
  consult: "Consultar este producto",
  catalogDisclaimer: "Catálogo de muestra con productos y precios aproximados. Confirma disponibilidad y precio final por WhatsApp."
};
