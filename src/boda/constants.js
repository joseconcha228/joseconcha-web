export const BRAND = "Mi Boda Viva";
export const SITE_ORIGIN = "https://joseconcha.cl";
export const WHATSAPP_NUMBER = "56988300774";
export const ADMIN_PIN = "2027";
export const DEMO_SLUG = "maria-y-jose";
export const DEMO_CODE = "MARIA-JOSE-2027";

export const CHALLENGES = [
  { id: "invitacion", order: 1, title: "Recibí mi invitación" },
  { id: "iglesia", order: 2, title: "Foto en la iglesia" },
  { id: "novios", order: 3, title: "Foto con los novios" },
  { id: "fiesta", order: 4, title: "Entrando a la fiesta" },
  { id: "mesa", order: 5, title: "Todos en la mesa" },
  { id: "baile", order: 6, title: "Foto en el baile" },
  { id: "dj", order: 7, title: "Foto con el DJ" },
];

export const LANDING_WHATSAPP_TEXT =
  "¿Te casas? Que ninguna foto de tu boda se pierda. Con Mi Boda Viva tus invitados suben todo por QR, por desafíos: iglesia, novios, baile, DJ. GRATIS 30 días para descargar todo en alta calidad. Crea tu boda gratis en joseconcha.cl/mibodaviva. Fotos impresas, álbum, DVD y pendrive se venden aparte.";

export const STORE_PRODUCTS = [
  { id: "foto-10x15", group: "Fotos sueltas impresas", name: "10x15", price: 990, unit: "c/u" },
  { id: "foto-13x18", group: "Fotos sueltas impresas", name: "13x18", price: 1990, unit: "c/u" },
  { id: "foto-20x30", group: "Fotos sueltas impresas", name: "20x30", price: 4990, unit: "c/u" },
  { id: "album-blanda", group: "Álbum físico", name: "Tapa blanda 30 fotos", price: 29990, unit: "" },
  { id: "album-dura", group: "Álbum físico", name: "Tapa dura premium 60 fotos", price: 59990, unit: "" },
  { id: "album-lujo", group: "Álbum físico", name: "Lujo 100 fotos", price: 99990, unit: "" },
  { id: "dvd", group: "DVD / Pendrive", name: "DVD video + fotos", price: 19990, unit: "" },
  { id: "pendrive-64", group: "DVD / Pendrive", name: "Pendrive 64 GB original", price: 29990, unit: "" },
  { id: "pendrive-128", group: "DVD / Pendrive", name: "Pendrive 128 GB + caja regalo", price: 39990, unit: "" },
  { id: "cuadro-30x40", group: "Cuadro", name: "Foto favorita 30x40 en cuadro", price: 24990, unit: "" },
];

export const SPONSOR_CATEGORIES = [
  "Joyerías",
  "Hoteles",
  "Cabañas",
  "Casas de novias",
  "Banqueteras",
  "Fotógrafos",
  "DJ",
  "Estilistas",
  "Salones",
];

export const SPONSOR_PLANS = [
  {
    id: "ciudad",
    name: "Plan Ciudad",
    detail: "Tu marca en las bodas de una ciudad. Llegas a 150 invitados por celebración.",
  },
  {
    id: "region",
    name: "Plan Región",
    detail: "Presencia en varias comunas de tu región, en el momento exacto de compra.",
  },
  {
    id: "premium",
    name: "Plan Premium",
    detail: "Auspicio destacado en invitación, muro y álbum de las bodas de tu rubro.",
  },
];

export const DEMO_WEDDING = {
  slug: DEMO_SLUG,
  code: DEMO_CODE,
  names: "María y José",
  date: "2027-03-14",
  dateLabel: "Sábado 14 de Marzo 2027",
  church: "Iglesia San José, Concepción",
  venue: "Salón Los Canelos",
  city: "Concepción",
  whatsapp: "",
  createdAt: "2026-12-01T12:00:00.000Z",
  demo: true,
};

export function weddingUrl(slug) {
  return `${SITE_ORIGIN}/mibodaviva/${slug}`;
}

export function formatClp(value) {
  return `$${Number(value).toLocaleString("es-CL")}`;
}

export function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function challengeById(id) {
  return CHALLENGES.find((item) => item.id === id) || CHALLENGES[0];
}
