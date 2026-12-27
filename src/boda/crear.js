import { weddingUrl } from "./constants.js";
import { copyText, formatDateCl, setStatus } from "./dom.js";
import { mountPage } from "./page.js";
import { downloadQrPng, renderQrSvg } from "./qr.js";
import { saveWedding } from "./storage.js";

mountPage("crear");

const form = document.getElementById("crear-form");
const result = document.getElementById("crear-result");
const status = document.getElementById("crear-status");
const inviteStatus = document.getElementById("invite-status");
let currentUrl = "";
let currentCode = "";

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const wedding = saveWedding({
    names: data.get("names"),
    date: data.get("date"),
    dateLabel: formatDateCl(String(data.get("date") || "")),
    church: data.get("church"),
    venue: data.get("venue"),
    city: data.get("city"),
    whatsapp: data.get("whatsapp"),
  });

  currentUrl = weddingUrl(wedding.slug);
  currentCode = wedding.code;
  document.getElementById("invite-names").textContent = wedding.names;
  document.getElementById("invite-meta").textContent =
    `${wedding.dateLabel} · ${wedding.church} · ${wedding.venue} · ${wedding.city}`;
  document.getElementById("invite-code").textContent = wedding.code;
  const urlLink = document.getElementById("invite-url");
  urlLink.href = `/mibodaviva/${wedding.slug}`;
  urlLink.textContent = currentUrl;
  await renderQrSvg(document.getElementById("invite-qr"), currentUrl);
  const share = document.getElementById("share-wa");
  share.href = `https://wa.me/?text=${encodeURIComponent(
    `Te invitamos a ${wedding.names}. Sube tus fotos y videos aquí: ${currentUrl} · Código ${wedding.code}`
  )}`;
  result.hidden = false;
  document.getElementById("crear-layout")?.classList.add("has-result");
  setStatus(status, "Boda creada. El QR ya se puede escanear.");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("download-qr")?.addEventListener("click", async () => {
  if (!currentUrl) return;
  await downloadQrPng(currentUrl, `${currentCode || "boda"}-qr.png`);
  setStatus(inviteStatus, "QR descargado en PNG.");
});

document.getElementById("copy-link")?.addEventListener("click", async () => {
  if (!currentUrl) return;
  const ok = await copyText(currentUrl);
  setStatus(inviteStatus, ok ? "Enlace copiado." : "Copia el enlace a mano.");
});
