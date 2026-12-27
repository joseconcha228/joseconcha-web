import { SPONSOR_CATEGORIES, SPONSOR_PLANS, whatsappLink } from "./constants.js";
import { escapeHtml, setStatus } from "./dom.js";
import { mountPage } from "./page.js";
import { saveSponsorLead } from "./storage.js";

mountPage("auspiciadores");

document.getElementById("rubros").innerHTML = SPONSOR_CATEGORIES.map(
  (item) => `<span class="mbv-pill">${escapeHtml(item)}</span>`
).join("");

document.getElementById("planes").innerHTML = SPONSOR_PLANS.map(
  (plan) => `
    <article class="mbv-card">
      <h3>${escapeHtml(plan.name)}</h3>
      <p>${escapeHtml(plan.detail)}</p>
    </article>
  `
).join("");

document.getElementById("rubro-select").innerHTML = SPONSOR_CATEGORIES.map(
  (item) => `<option>${escapeHtml(item)}</option>`
).join("");

document.getElementById("plan-select").innerHTML = SPONSOR_PLANS.map(
  (plan) => `<option value="${escapeHtml(plan.name)}">${escapeHtml(plan.name)}</option>`
).join("");

document.getElementById("sponsor-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const lead = {
    comercio: String(data.get("comercio") || "").trim(),
    rubro: String(data.get("rubro") || "").trim(),
    ciudad: String(data.get("ciudad") || "").trim(),
    whatsapp: String(data.get("whatsapp") || "").trim(),
    plan: String(data.get("plan") || "").trim(),
  };
  saveSponsorLead(lead);
  const text = [
    "Hola, soy Jose de Mi Boda Viva. Los novios crean su boda gratis, y tu marca aparece justo cuando están comprando. Llegas a 150 invitados por boda, en tu ciudad. ¿Te anoto como auspiciador? joseconcha.cl/auspiciadores",
    "",
    "Nueva solicitud de auspicio:",
    `Nombre comercio: ${lead.comercio}`,
    `Rubro: ${lead.rubro}`,
    `Ciudad: ${lead.ciudad}`,
    `WhatsApp: ${lead.whatsapp}`,
    `Plan: ${lead.plan}`,
  ].join("\n");
  window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  setStatus(
    document.getElementById("sponsor-status"),
    "Solicitud lista. Abrimos WhatsApp con tus datos para confirmar el auspicio."
  );
});
