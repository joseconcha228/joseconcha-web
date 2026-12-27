import { weddingUrl } from "./constants.js";
import { escapeHtml, setStatus } from "./dom.js";
import { mountPage } from "./page.js";
import { renderQrSvg } from "./qr.js";
import { getWedding } from "./storage.js";

mountPage("crear");

const parts = location.pathname.replace(/\/+$/, "").split("/");
const slug = parts[parts.length - 1] === "ver" ? "" : parts[parts.length - 1];
const wedding = slug ? getWedding(slug) : null;
const status = document.getElementById("wedding-status");

if (!wedding) {
  document.getElementById("wedding-names").textContent = "Boda no encontrada";
  document.getElementById("wedding-meta").textContent =
    "Esta invitación se crea y se guarda en el dispositivo de los novios. Abre la demo o crea tu boda.";
  setStatus(status, "Si acabas de crear la boda, ábrela en el mismo teléfono o computador.");
} else {
  const url = weddingUrl(wedding.slug);
  document.title = `${wedding.names} — Mi Boda Viva`;
  document.getElementById("wedding-names").textContent = wedding.names;
  document.getElementById("wedding-meta").innerHTML = `${escapeHtml(wedding.dateLabel || wedding.date)}<br>${escapeHtml(wedding.church)}<br>${escapeHtml(wedding.venue)} · ${escapeHtml(wedding.city)}`;
  document.getElementById("wedding-code").textContent = wedding.code;
  document.getElementById("wedding-url").textContent = url;
  renderQrSvg(document.getElementById("wedding-qr"), url);
}
