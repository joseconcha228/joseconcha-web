import { STORE_PRODUCTS, formatClp, whatsappLink } from "./constants.js";
import { escapeHtml, setStatus } from "./dom.js";
import { mountPage } from "./page.js";
import { getCart, setCart } from "./storage.js";

mountPage("tienda");

const grid = document.getElementById("store-grid");
const lines = document.getElementById("cart-lines");
const totalNode = document.getElementById("cart-total");

function productById(id) {
  return STORE_PRODUCTS.find((item) => item.id === id);
}

function cartMap() {
  const map = new Map();
  getCart().forEach((row) => map.set(row.id, row.qty));
  return map;
}

function saveMap(map) {
  setCart([...map.entries()].filter(([, qty]) => qty > 0).map(([id, qty]) => ({ id, qty })));
}

function cartTotal(map) {
  let total = 0;
  map.forEach((qty, id) => {
    total += (productById(id)?.price || 0) * qty;
  });
  return total;
}

function render() {
  const map = cartMap();
  const groups = [...new Set(STORE_PRODUCTS.map((item) => item.group))];
  grid.innerHTML = groups
    .map((group) => {
      const cards = STORE_PRODUCTS.filter((item) => item.group === group)
        .map((item) => {
          const qty = map.get(item.id) || 0;
          const price = `${formatClp(item.price)}${item.unit ? ` ${item.unit}` : ""}`;
          return `
            <article class="mbv-card mbv-product">
              <p class="mbv-kicker">${escapeHtml(group)}</p>
              <h2>${escapeHtml(item.name)}</h2>
              <p class="mbv-price">${price}</p>
              <div class="mbv-qty">
                <button type="button" data-dec="${item.id}" aria-label="Quitar ${escapeHtml(item.name)}">−</button>
                <span>${qty}</span>
                <button type="button" data-inc="${item.id}" aria-label="Agregar ${escapeHtml(item.name)}">+</button>
              </div>
            </article>
          `;
        })
        .join("");
      return cards;
    })
    .join("");

  const items = [...map.entries()].filter(([, qty]) => qty > 0);
  lines.innerHTML = items.length
    ? items
        .map(([id, qty]) => {
          const product = productById(id);
          return `<p>${escapeHtml(product.name)} × ${qty} · ${formatClp(product.price * qty)}</p>`;
        })
        .join("")
    : "<p class='mbv-muted'>Aún no agregas productos.</p>";
  totalNode.textContent = `Total ${formatClp(cartTotal(map))}`;
}

grid?.addEventListener("click", (event) => {
  const inc = event.target.closest("[data-inc]");
  const dec = event.target.closest("[data-dec]");
  const map = cartMap();
  if (inc) {
    const id = inc.getAttribute("data-inc");
    map.set(id, (map.get(id) || 0) + 1);
  }
  if (dec) {
    const id = dec.getAttribute("data-dec");
    map.set(id, Math.max(0, (map.get(id) || 0) - 1));
  }
  if (inc || dec) {
    saveMap(map);
    render();
  }
});

document.getElementById("order-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const map = cartMap();
  if (![...map.values()].some((qty) => qty > 0)) {
    setStatus(document.getElementById("order-status"), "Agrega al menos un producto.");
    return;
  }
  const data = new FormData(form);
  const detail = [...map.entries()]
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = productById(id);
      return `- ${product.name} x${qty} (${formatClp(product.price * qty)})`;
    })
    .join("\n");
  const text = [
    "Hola José, quiero pedir recuerdos de Mi Boda Viva.",
    data.get("code") ? `Código de boda: ${data.get("code")}` : "",
    `Ciudad: ${data.get("city")}`,
    `Dirección: ${data.get("address")}`,
    "Pedido:",
    detail,
    `Total: ${formatClp(cartTotal(map))}`,
  ]
    .filter(Boolean)
    .join("\n");
  window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  setStatus(document.getElementById("order-status"), "Abrimos WhatsApp con tu pedido.");
});

render();
