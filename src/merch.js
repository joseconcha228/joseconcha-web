import QRCode from "qrcode";

const ARTIST_URL = "https://open.spotify.com/artist/1wSJoCZVV0dxXYnDJ26rXu";

const releases = [
  { id: "bienaventurados", title: "Los Bienaventurados", cover: "/covers/bienaventurados.jpg", spotify: "https://open.spotify.com/album/0Ggtqqt2r6Gs9Tg6niEpyO" },
  { id: "yosoy", title: "Jesús el gran YoSoY", cover: "/covers/yosoy.jpg", spotify: "https://open.spotify.com/album/4d9u3wsEpjYFNdfwCRj8M9" },
  { id: "puedo-creer", title: "Puedo Creer en Ti", cover: "/covers/puedo-creer.jpg", spotify: "https://open.spotify.com/album/41fV2agFseNyNwDd67cxih" },
  { id: "creer", title: "Creer en Ti", cover: "/covers/creer.jpg", spotify: "https://open.spotify.com/album/7nBQUiUFNu9KZ8nBQh0qFb" },
  { id: "enfermo", title: "Enfermo De Amor", cover: "/covers/enfermo.jpg", spotify: "https://open.spotify.com/album/1LQujixYndxj3mgiapg4Sj" },
  { id: "josefa", title: "Josefa Isabel", cover: "/covers/josefa.jpg", spotify: "https://open.spotify.com/album/0MfKZJVFIK9W7mtX93095W" },
  { id: "amargura", title: "Amargura", cover: "/covers/amargura.jpg", spotify: "https://open.spotify.com/album/7Emp0agq0n6uAtzucsWpfN" },
  { id: "locura", title: "Locura", cover: "/covers/locura.jpg", spotify: "https://open.spotify.com/album/6tAx90CyAJNJvpFRiVYtck" },
  { id: "mirame", title: "Mírame Aquí", cover: "/covers/mirame-aqui.jpg", spotify: "https://open.spotify.com/album/0CpQk2562VcJNiDJZlvqhX" },
  { id: "locura-amor", title: "Locura de Amor", cover: "/covers/locura-amor.jpg", spotify: "https://open.spotify.com/album/6tAx90CyAJNJvpFRiVYtck" },
  { id: "si-supieras", title: "Si Supieras", cover: "/covers/si-supieras.jpg", spotify: "https://open.spotify.com/album/6SZzWLPnXLuB65McoYmOSS" },
  { id: "alma-piel", title: "El Alma se Hace Piel", cover: "/covers/alma-piel.jpg", spotify: "https://open.spotify.com/album/1e7bt3LqbA70w9LIjJC29s" },
  { id: "odio", title: "Odio (AntiPoema)", cover: "/covers/odio-antipoema.jpg", spotify: "https://open.spotify.com/album/5Z67H4GHSZD5QjZ24qeUyn" },
];

const colors = {
  obsidiana: { label: "Negro Obsidiana", fill: "#0c0c0e", ink: "#f5f1e8", seam: "#2a2a30" },
  marfil: { label: "Marfil / Blanco", fill: "#f3efe6", ink: "#1a1612", seam: "#d9d0c0" },
  grafito: { label: "Grafito", fill: "#3a3a40", ink: "#f5f1e8", seam: "#55555c" },
};

const placements = {
  frente: "Frente",
  espalda: "Espalda",
  ambos: "Frente y espalda",
};

const state = {
  releaseId: "bienaventurados",
  garment: "polera",
  color: "obsidiana",
  placement: "frente",
  size: "M",
  signature: true,
  songQr: true,
};

const picker = document.getElementById("merch-covers");
const stage = document.getElementById("merch-stage");
const sheet = document.getElementById("merch-sheet");
const qrCache = new Map();

function currentRelease() {
  return releases.find((item) => item.id === state.releaseId) || releases[0];
}

function garmentName() {
  return state.garment === "poleron" ? "polerón" : "polera";
}

function placementLabel() {
  return placements[state.placement] || placements.frente;
}

function songUrl(release) {
  return release.spotify || ARTIST_URL;
}

function viewsForPlacement() {
  if (state.placement === "espalda") return ["espalda"];
  if (state.placement === "ambos") return ["frente", "espalda"];
  return ["frente"];
}

async function qrSvg(url) {
  if (qrCache.has(url)) return qrCache.get(url);
  const svg = await QRCode.toString(url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 1,
    color: { dark: "#1a1612", light: "#f5f1e8" },
    width: 180,
  });
  qrCache.set(url, svg);
  return svg;
}

function renderPicker() {
  if (!picker) return;
  picker.innerHTML = releases
    .map((item) => {
      const pressed = item.id === state.releaseId ? "true" : "false";
      return `
        <button class="cover-pick" type="button" data-release="${item.id}" aria-pressed="${pressed}">
          <img src="${item.cover}" alt="Portada de ${item.title}" />
          <span>${item.title}</span>
        </button>
      `;
    })
    .join("");
}

function garmentSvg(view) {
  const color = colors[state.color];
  const hoodie = state.garment === "poleron";
  const back = view === "espalda";
  return `
    <svg class="garment-svg" viewBox="0 0 420 500" role="img" aria-label="${garmentName()} ${color.label}, ${back ? "espalda" : "frente"}">
      <defs>
        <linearGradient id="cloth-${view}" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${color.fill}" />
          <stop offset="1" stop-color="${color.seam}" />
        </linearGradient>
      </defs>
      ${
        hoodie
          ? `<path d="M148 78 C148 28 272 28 272 78 L292 108 L248 124 C236 86 184 86 172 124 L128 108 Z" fill="${color.fill}" stroke="${color.seam}" />`
          : ""
      }
      <path d="M78 128 L148 92 L176 128 L244 128 L272 92 L342 128 L318 188 L292 176 L292 430 L128 430 L128 176 L102 188 Z" fill="url(#cloth-${view})" stroke="${color.seam}" stroke-width="2" />
      ${
        back
          ? `<path d="M176 128 C188 142 232 142 244 128" fill="none" stroke="${color.seam}" stroke-width="3" />`
          : `<path d="M176 128 C188 156 232 156 244 128" fill="none" stroke="${color.seam}" stroke-width="3" />`
      }
      ${hoodie ? `<path d="M196 168 L196 214 M224 168 L224 214" stroke="${color.ink}" stroke-opacity="0.35" stroke-width="2" />` : ""}
    </svg>
  `;
}

function sealMarkup() {
  if (!state.signature) return "";
  return `
    <div class="author-seal" aria-hidden="true">
      <span class="author-seal-mark">JC</span>
      <span class="author-seal-copy">
        <strong>JOSÉ CONCHA</strong>
        <em>Edición de autor</em>
      </span>
    </div>
  `;
}

function garmentCard(view, release, qr) {
  const back = view === "espalda";
  return `
    <figure class="garment-mock ${back ? "is-back-view" : "is-front-view"}">
      ${garmentSvg(view)}
      <div class="garment-print ${back ? "is-back" : "is-front"}">
        <img src="${release.cover}" alt="Portada de ${release.title} sobre la ${garmentName()}" />
        ${back ? `<p class="garment-poem">${release.title}</p>` : ""}
      </div>
      <div class="garment-hem">
        ${sealMarkup()}
        ${
          state.songQr
            ? `<a class="garment-qr" href="${songUrl(release)}" target="_blank" rel="noopener noreferrer" aria-label="Código QR para escuchar ${release.title}">
                ${qr}
              </a>`
            : ""
        }
      </div>
      <figcaption>${back ? "Espalda" : "Frente"}</figcaption>
    </figure>
  `;
}

async function renderStage() {
  if (!stage) return;
  const release = currentRelease();
  const color = colors[state.color];
  const qr = state.songQr ? await qrSvg(songUrl(release)) : "";
  stage.dataset.color = state.color;
  stage.dataset.placement = state.placement;
  const views = viewsForPlacement();
  stage.innerHTML = `
    <div class="garment-pair ${views.length > 1 ? "is-pair" : ""}">
      ${views.map((view) => garmentCard(view, release, qr)).join("")}
    </div>
    <p class="merch-caption">${garmentName()} · ${color.label} · talla ${state.size} · ${placementLabel()}</p>
    <p class="merch-caption">${release.title}${state.signature ? " · sello JC" : ""}${state.songQr ? " · QR de la canción" : ""}</p>
  `;
}

async function renderSheet() {
  if (!sheet) return;
  const release = currentRelease();
  const qr = state.songQr ? await qrSvg(songUrl(release)) : "";
  sheet.innerHTML = `
    <p class="sheet-kicker">Lámina para estampar · DTF / serigrafía / sublimación</p>
    <img src="${release.cover}" alt="Portada de ${release.title}" />
    <h3>${release.title}</h3>
    ${state.signature ? `<div class="author-seal sheet-seal"><span class="author-seal-mark">JC</span><span class="author-seal-copy"><strong>JOSÉ CONCHA</strong><em>Edición de autor</em></span></div>` : ""}
    ${state.songQr ? `<div class="sheet-qr">${qr}<p>QR de la canción · ${songUrl(release)}</p></div>` : ""}
    <p>${garmentName()} · ${colors[state.color].label} · talla ${state.size} · estampado ${placementLabel()}</p>
  `;
}

async function renderAll() {
  renderPicker();
  await renderStage();
  await renderSheet();
  document.querySelectorAll("[data-merch]").forEach((control) => {
    const key = control.getAttribute("data-merch");
    if (control.type === "checkbox") control.checked = Boolean(state[key]);
    else control.value = state[key];
  });
}

picker?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-release]");
  if (!button) return;
  state.releaseId = button.dataset.release;
  renderAll();
});

document.querySelectorAll("[data-merch]").forEach((control) => {
  control.addEventListener("change", () => {
    const key = control.getAttribute("data-merch");
    state[key] = control.type === "checkbox" ? control.checked : control.value;
    renderAll();
  });
});

document.getElementById("print-merch")?.addEventListener("click", () => {
  document.body.dataset.print = "merch";
  window.print();
});

document.getElementById("download-merch")?.addEventListener("click", async () => {
  const release = currentRelease();
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 2000;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f5f1e8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

  const image = new Image();
  image.src = release.cover;
  await image.decode();
  const size = 980;
  ctx.drawImage(image, (canvas.width - size) / 2, 220, size, size);
  ctx.fillStyle = "#1a1612";
  ctx.textAlign = "center";
  ctx.font = "500 54px Cinzel, serif";
  ctx.fillText(release.title, canvas.width / 2, 1320);
  if (state.signature) {
    ctx.fillStyle = "#8a6a22";
    ctx.font = "500 42px Cinzel, serif";
    ctx.fillText("JC  ·  JOSÉ CONCHA  ·  EDICIÓN DE AUTOR", canvas.width / 2, 1400);
  }
  if (state.songQr) {
    const qrUrl = await QRCode.toDataURL(songUrl(release), {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 280,
      color: { dark: "#1a1612", light: "#f5f1e8" },
    });
    const qrImage = new Image();
    qrImage.src = qrUrl;
    await qrImage.decode();
    ctx.drawImage(qrImage, canvas.width / 2 - 90, 1450, 180, 180);
  }
  ctx.fillStyle = "#333";
  ctx.font = "400 28px sans-serif";
  ctx.fillText(
    `${garmentName()} · ${colors[state.color].label} · talla ${state.size} · ${placementLabel()}`,
    canvas.width / 2,
    1680
  );

  const link = document.createElement("a");
  link.download = `jose-concha-${release.id}-${state.garment}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
});

document.getElementById("order-merch")?.addEventListener("click", () => {
  const release = currentRelease();
  const text = [
    "Hola José, quiero pedir merch oficial desde tu sitio.",
    `Prenda: ${garmentName()}`,
    `Color: ${colors[state.color].label}`,
    `Talla: ${state.size}`,
    `Ubicación del estampado: ${placementLabel()}`,
    `Canción / portada: ${release.title}`,
    state.signature ? "Sello de autor: JC · JOSÉ CONCHA · Edición de autor" : "Sello de autor: no",
    state.songQr ? `QR escaneable de la canción: sí · ${songUrl(release)}` : "QR escaneable de la canción: no",
  ].join("\n");
  window.open(`https://wa.me/56988300774?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

window.addEventListener("afterprint", () => {
  if (document.body.dataset.print === "merch") delete document.body.dataset.print;
});

renderAll();
