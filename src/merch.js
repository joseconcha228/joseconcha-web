const releases = [
  { id: "bienaventurados", title: "Los Bienaventurados", cover: "/covers/bienaventurados.jpg" },
  { id: "yosoy", title: "Jesús el gran YoSoY", cover: "/covers/yosoy.jpg" },
  { id: "puedo-creer", title: "Puedo Creer en Ti", cover: "/covers/puedo-creer.jpg" },
  { id: "creer", title: "Creer en Ti", cover: "/covers/creer.jpg" },
  { id: "enfermo", title: "Enfermo De Amor", cover: "/covers/enfermo.jpg" },
  { id: "josefa", title: "Josefa Isabel", cover: "/covers/josefa.jpg" },
  { id: "amargura", title: "Amargura", cover: "/covers/amargura.jpg" },
  { id: "locura", title: "Locura", cover: "/covers/locura.jpg" },
  { id: "mirame", title: "Mírame Aquí", cover: "/covers/mirame-aqui.jpg" },
  { id: "locura-amor", title: "Locura de Amor", cover: "/covers/locura-amor.jpg" },
  { id: "si-supieras", title: "Si Supieras", cover: "/covers/si-supieras.jpg" },
  { id: "alma-piel", title: "El Alma se Hace Piel", cover: "/covers/alma-piel.jpg" },
  { id: "odio", title: "Odio (AntiPoema)", cover: "/covers/odio-antipoema.jpg" },
];

const colors = {
  obsidiana: { label: "Negro Obsidiana", fill: "#0c0c0e", ink: "#f5f1e8", seam: "#2a2a30" },
  marfil: { label: "Marfil / Blanco", fill: "#f3efe6", ink: "#1a1612", seam: "#d9d0c0" },
  grafito: { label: "Grafito", fill: "#3a3a40", ink: "#f5f1e8", seam: "#55555c" },
};

const state = {
  releaseId: "bienaventurados",
  garment: "polera",
  color: "obsidiana",
  placement: "frente",
  size: "M",
  signature: true,
};

const picker = document.getElementById("merch-covers");
const stage = document.getElementById("merch-stage");
const sheet = document.getElementById("merch-sheet");

function currentRelease() {
  return releases.find((item) => item.id === state.releaseId) || releases[0];
}

function garmentName() {
  return state.garment === "poleron" ? "polerón" : "polera";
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

function garmentSvg() {
  const color = colors[state.color];
  const hoodie = state.garment === "poleron";
  const back = state.placement === "espalda";
  return `
    <svg class="garment-svg" viewBox="0 0 420 500" role="img" aria-label="${garmentName()} ${color.label}, estampado ${state.placement}">
      <defs>
        <linearGradient id="cloth" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${color.fill}" />
          <stop offset="1" stop-color="${color.seam}" />
        </linearGradient>
      </defs>
      ${
        hoodie
          ? `<path d="M148 78 C148 28 272 28 272 78 L292 108 L248 124 C236 86 184 86 172 124 L128 108 Z" fill="${color.fill}" stroke="${color.seam}" />`
          : ""
      }
      <path d="M78 128 L148 92 L176 128 L244 128 L272 92 L342 128 L318 188 L292 176 L292 430 L128 430 L128 176 L102 188 Z" fill="url(#cloth)" stroke="${color.seam}" stroke-width="2" />
      <path d="M176 128 C188 156 232 156 244 128" fill="none" stroke="${color.seam}" stroke-width="3" />
      ${hoodie ? `<path d="M196 168 L196 214 M224 168 L224 214" stroke="${color.ink}" stroke-opacity="0.35" stroke-width="2" />` : ""}
      ${back ? "" : `<rect x="156" y="176" width="108" height="108" fill="none" stroke="#d4af37" stroke-opacity="0.55" />`}
    </svg>
  `;
}

function renderStage() {
  if (!stage) return;
  const release = currentRelease();
  const color = colors[state.color];
  stage.dataset.color = state.color;
  stage.dataset.placement = state.placement;
  stage.innerHTML = `
    <div class="garment-mock">
      ${garmentSvg()}
      <div class="garment-print ${state.placement === "espalda" ? "is-back" : ""}">
        <img src="${release.cover}" alt="Portada de ${release.title} sobre la ${garmentName()}" />
        ${state.signature ? `<p>JOSÉ CONCHA</p>` : ""}
      </div>
    </div>
    <p class="merch-caption">${garmentName()} · ${color.label} · talla ${state.size} · ${state.placement}</p>
    <p class="merch-caption">${release.title}</p>
  `;
}

function renderSheet() {
  if (!sheet) return;
  const release = currentRelease();
  sheet.innerHTML = `
    <p class="sheet-kicker">Lámina para estampar · DTF / serigrafía / sublimación</p>
    <img src="${release.cover}" alt="Portada de ${release.title}" />
    <h3>${release.title}</h3>
    <p class="sheet-sign">JOSÉ CONCHA</p>
    <p>${garmentName()} · ${colors[state.color].label} · talla ${state.size} · estampado ${state.placement}</p>
  `;
}

function renderAll() {
  renderPicker();
  renderStage();
  renderSheet();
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
  ctx.fillStyle = "#8a6a22";
  ctx.font = "500 42px Cinzel, serif";
  ctx.fillText("JOSÉ CONCHA", canvas.width / 2, 1400);
  ctx.fillStyle = "#333";
  ctx.font = "400 28px sans-serif";
  ctx.fillText(
    `${garmentName()} · ${colors[state.color].label} · talla ${state.size} · ${state.placement}`,
    canvas.width / 2,
    1480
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
    `Ubicación del estampado: ${state.placement}`,
    `Portada: ${release.title}`,
    state.signature ? "Firma JOSÉ CONCHA: sí" : "Firma JOSÉ CONCHA: no",
  ].join("\n");
  window.open(`https://wa.me/56988300774?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

window.addEventListener("afterprint", () => {
  if (document.body.dataset.print === "merch") delete document.body.dataset.print;
});

renderAll();
