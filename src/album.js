const covers = [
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

const catalog = [
  { id: "bienaventurados", title: "Los Bienaventurados" },
  { id: "yosoy", title: "Jesús el gran YoSoY" },
  { id: "puedo-creer", title: "Puedo Creer en Ti (Jazz & Blues)" },
  { id: "creer", title: "Creer en Ti" },
  { id: "cumbre", title: "De la Cumbre del Calvario" },
  { id: "bondad", title: "La Bondad de Dios" },
  { id: "redimido", title: "Redimido Soy por Él" },
  { id: "gratitud", title: "Una Nueva Gratitud" },
  { id: "tocas", title: "Si Tú Me Tocas" },
  { id: "enfermo", title: "Enfermo De Amor" },
  { id: "josefa", title: "Josefa Isabel" },
  { id: "magia-1", title: "Poema N1 Magia" },
  { id: "magia-2", title: "Poema N2 Magia" },
  { id: "magia-3", title: "Poema N3 Magia" },
  { id: "magia-4", title: "Poema N4 Magia" },
  { id: "magia-5", title: "Poema N5 Magia" },
  { id: "magia-6", title: "Poema N6 Magia" },
  { id: "magia-7", title: "Poema N7 Magia" },
  { id: "locura-1", title: "Poema N1 Locura" },
  { id: "locura-2", title: "Poema N2 Locura" },
  { id: "locura-3", title: "Poema N3 Locura" },
  { id: "locura-4", title: "Poema N4 Locura" },
  { id: "locura-5", title: "Poema N5 Locura" },
  { id: "locura-6", title: "Poema N6 Locura" },
  { id: "locura-amor", title: "Locura de Amor" },
  { id: "amargura", title: "Amargura" },
  { id: "si-supieras", title: "Si Supieras" },
  { id: "alma-piel", title: "El Alma se Hace Piel" },
  { id: "mirame", title: "Mirame aquí -Pop" },
  { id: "odio", title: "Odio (AntiPoema)" },
  { id: "sabes", title: "Sabes Hermano" },
  { id: "esta-aqui", title: "Está aquí" },
  { id: "ante-ojos", title: "Ante tus ojos" },
];

const existingAlbums = [
  {
    id: "bienaventurados",
    title: "Los Bienaventurados",
    coverId: "bienaventurados",
    tracks: ["Los Bienaventurados"],
  },
  {
    id: "yosoy",
    title: "Jesús el gran YoSoY",
    coverId: "yosoy",
    tracks: ["Jesús el gran YoSoY"],
  },
  {
    id: "puedo-creer",
    title: "Puedo Creer en Ti (Jazz & Blues)",
    coverId: "puedo-creer",
    tracks: ["Puedo Creer en Ti (Jazz & Blues)"],
  },
  {
    id: "creer",
    title: "Creer en Ti",
    coverId: "creer",
    tracks: [
      "Creer en Ti",
      "Creer en Ti - electroacústico",
      "Creer en Ti (balada pop)",
      "Creer en ti (electrosinfonico)",
      "Creer en Ti (piano)",
      "Creer en Ti (balada,)",
      "Creer en Ti (Rock)",
      "Creer en Ti - Rock Sinfónico",
    ],
  },
  {
    id: "enfermo",
    title: "Enfermo De Amor",
    coverId: "enfermo",
    tracks: [
      "Enfermo de Amor",
      "Enfermo De Amor - Sinfónico",
      "Enfermo de Amor (Rock Medieval)",
      "Enfermo de Amor - Metal Sinfónico",
      "Enfermo de Amor (Orquesta)",
      "Enfermo de Amor (Balada Rock)",
      "Enfermo de Amor (Balada Pop)",
      "Enfermo de Amor (Violines)",
      "Enfermo de Amor (Opera)",
      "Enfermo de Amor (Latin Pop)",
      "Enfermo de Amor (Opera pop)",
      "Enfermo de Amor (Classic pop)",
    ],
  },
  {
    id: "josefa",
    title: "Josefa Isabel",
    coverId: "josefa",
    tracks: [
      "Josefa Isabel",
      "Poema N1 Magia",
      "Poema N2 Magia",
      "Poema N3 Magia",
      "Poema N4 Magia",
      "Poema N5 Magia",
      "Poema N6 Magia",
      "Poema N7 Magia",
    ],
  },
  {
    id: "amargura",
    title: "Amargura",
    coverId: "amargura",
    tracks: [
      "Amargura",
      "Amargura (Hip Hop)",
      "Amargura (Rap)",
      "Amargura (AntiRap)",
      "Amargura (PopHop)",
      "Amargura (Hip Soul)",
      "Amargura -Traap",
    ],
  },
  {
    id: "locura",
    title: "Locura",
    coverId: "locura",
    tracks: [
      "Poema N1 Locura",
      "Poema N2 Locura",
      "Poema N3 Locura",
      "Poema N4 Locura",
      "Poema N5 Locura",
      "Poema N6 Locura",
      "Locura de Amor",
    ],
  },
];

const formats = {
  digipack: { label: "CD Digipack + Libreto de Poemas", unit: 12900 },
  coleccion: { label: "Edición Coleccionista (CD + Poemario Impreso)", unit: 24900 },
  vinilo: { label: "Edición Lanzadera / Vinilo de Lujo", unit: 39900 },
};

const discounts = { 1: 0, 10: 0.08, 25: 0.12, 50: 0.18, 100: 0.25 };
const priceNote = "Valor referencial estimado (CLP) — sujeto a cotización final de imprenta";

const state = {
  mode: "existente",
  existingId: "bienaventurados",
  title: "Poemas Musicalizados — Edición Especial",
  coverId: "bienaventurados",
  dedication: "",
  selected: ["bienaventurados", "yosoy", "puedo-creer", "cumbre"],
  format: "digipack",
  quantity: 1,
};

const trackBox = document.getElementById("album-tracks");
const preview = document.getElementById("album-preview");
const sheet = document.getElementById("album-sheet");
const priceBox = document.getElementById("album-price");
const status = document.getElementById("album-status");

function clp(value) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

function coverById(id) {
  return covers.find((item) => item.id === id) || covers[0];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function currentAlbum() {
  if (state.mode === "existente") {
    const album = existingAlbums.find((item) => item.id === state.existingId) || existingAlbums[0];
    return {
      title: album.title,
      cover: coverById(state.coverId || album.coverId),
      tracks: album.tracks,
      dedication: state.dedication.trim(),
    };
  }
  return {
    title: state.title.trim() || "Poemas Musicalizados — Edición Especial",
    cover: coverById(state.coverId),
    tracks: state.selected
      .map((id) => catalog.find((item) => item.id === id))
      .filter(Boolean)
      .map((item) => item.title),
    dedication: state.dedication.trim(),
  };
}

function quote() {
  const format = formats[state.format];
  const discount = discounts[state.quantity] ?? 0;
  const unit = Math.round(format.unit * (1 - discount));
  return {
    format,
    discount,
    unit,
    listUnit: format.unit,
    total: unit * state.quantity,
  };
}

function trackItems(tracks) {
  if (!tracks.length) return "<li>Elige al menos una obra del catálogo.</li>";
  return tracks
    .map((track, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(track)}</li>`)
    .join("");
}

function sleeveMarkup(album) {
  return `
    <div class="sleeve-pair">
      <figure class="sleeve sleeve-front">
        <img src="${album.cover.cover}" alt="Portada de ${escapeHtml(album.title)}" />
        <figcaption class="sleeve-front-copy">
          <p>JOSÉ CONCHA</p>
          <h3>${escapeHtml(album.title)}</h3>
          <p>POEMAS MUSICALIZADOS</p>
        </figcaption>
      </figure>
      <article class="sleeve sleeve-back">
        <p class="meta">JOSÉ CONCHA · POEMAS MUSICALIZADOS</p>
        <h3>${escapeHtml(album.title)}</h3>
        <ol>${trackItems(album.tracks)}</ol>
        <p class="sleeve-dedication">${escapeHtml(album.dedication || "Dedicatoria opcional en la contraportada.")}</p>
        <p class="sleeve-ref">Spotify · YouTube · José Concha</p>
      </article>
    </div>
  `;
}

function renderTracks() {
  if (!trackBox) return;
  if (state.mode === "existente") {
    const album = existingAlbums.find((item) => item.id === state.existingId) || existingAlbums[0];
    trackBox.innerHTML = `
      <p class="meta">Tracklist verificado</p>
      <ol class="album-tracklist">
        ${album.tracks.map((track) => `<li>${escapeHtml(track)}</li>`).join("")}
      </ol>
    `;
    return;
  }

  const ordered = state.selected
    .map((id) => catalog.find((item) => item.id === id))
    .filter(Boolean);

  trackBox.innerHTML = `
    <p class="meta">Orden del álbum</p>
    <ol class="album-order-list">
      ${
        ordered.length
          ? ordered
              .map(
                (item, index) => `
                  <li>
                    <span>${String(index + 1).padStart(2, "0")} · ${escapeHtml(item.title)}</span>
                    <span class="album-order">
                      <button type="button" data-move="${item.id}" data-dir="-1" ${index === 0 ? "disabled" : ""}>Subir</button>
                      <button type="button" data-move="${item.id}" data-dir="1" ${index === ordered.length - 1 ? "disabled" : ""}>Bajar</button>
                    </span>
                  </li>
                `
              )
              .join("")
          : "<li>Ninguna obra seleccionada.</li>"
      }
    </ol>
    <p class="meta">Catálogo verificado</p>
    <div class="album-catalog">
      ${catalog
        .map((item) => {
          const checked = state.selected.includes(item.id) ? "checked" : "";
          return `
            <label class="poem-toggle album-toggle">
              <input type="checkbox" data-track="${item.id}" ${checked} />
              <span>${escapeHtml(item.title)}</span>
            </label>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderPrice() {
  if (!priceBox) return;
  const q = quote();
  const discountNote = q.discount
    ? `Descuento referencial por tiraje: ${Math.round(q.discount * 100)}%.`
    : "1 unidad regalo, sin descuento referencial por tiraje.";
  priceBox.innerHTML = `
    <p class="meta">Valor Referencial</p>
    <p class="album-total">${clp(q.total)}</p>
    <p>${escapeHtml(q.format.label)}</p>
    <p>${state.quantity} ${state.quantity === 1 ? "unidad" : "copias"} · ${clp(q.unit)} c/u</p>
    <p>Valor unitario de lista: ${clp(q.listUnit)}</p>
    <p>${discountNote}</p>
    <p class="price-note">${priceNote}</p>
  `;
}

function renderPreview() {
  const album = currentAlbum();
  const markup = sleeveMarkup(album);
  if (preview) preview.innerHTML = markup;
  if (sheet) {
    sheet.innerHTML = `
      <section class="album-print-page">
        <p class="sheet-kicker">Carátula · frente</p>
        <figure class="sleeve sleeve-front print-sleeve">
          <img src="${album.cover.cover}" alt="" />
          <figcaption class="sleeve-front-copy">
            <p>JOSÉ CONCHA</p>
            <h3>${escapeHtml(album.title)}</h3>
            <p>POEMAS MUSICALIZADOS</p>
          </figcaption>
        </figure>
      </section>
      <section class="album-print-page">
        <p class="sheet-kicker">Carátula · contraportada</p>
        <article class="sleeve sleeve-back print-sleeve">
          <p class="meta">JOSÉ CONCHA · POEMAS MUSICALIZADOS</p>
          <h3>${escapeHtml(album.title)}</h3>
          <ol>${trackItems(album.tracks)}</ol>
          <p class="sleeve-dedication">${escapeHtml(album.dedication || "")}</p>
          <p class="sleeve-ref">Spotify · YouTube · José Concha</p>
        </article>
      </section>
      <section class="album-print-page booklet-head">
        <p class="sheet-kicker">Libreto de poemas</p>
        <h3>JOSÉ CONCHA · POEMAS MUSICALIZADOS</h3>
        <p>${escapeHtml(album.title)}</p>
        <ol>${album.tracks.map((track) => `<li>${escapeHtml(track)}</li>`).join("")}</ol>
        <p>${escapeHtml(album.dedication)}</p>
        <p>${priceNote}</p>
      </section>
    `;
  }
}

function syncControls() {
  document.querySelectorAll("[data-album-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.albumMode === state.mode));
  });
  const existing = document.getElementById("album-existing");
  const custom = document.getElementById("album-custom-fields");
  if (existing) existing.hidden = state.mode !== "existente";
  if (custom) custom.hidden = state.mode !== "propio";
  const title = document.getElementById("album-title");
  if (title && document.activeElement !== title) title.value = state.title;
  const dedication = document.getElementById("album-dedication");
  if (dedication && document.activeElement !== dedication) dedication.value = state.dedication;
  const format = document.getElementById("album-format");
  if (format) format.value = state.format;
  const quantity = document.getElementById("album-quantity");
  if (quantity) quantity.value = String(state.quantity);
  const existingSelect = document.getElementById("album-existing-select");
  if (existingSelect) existingSelect.value = state.existingId;
  document.querySelectorAll("[data-album-cover]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.albumCover === state.coverId));
  });
}

function renderAll() {
  renderTracks();
  renderPrice();
  renderPreview();
  syncControls();
}

function setStatus(message) {
  if (status) status.textContent = message;
}

document.querySelectorAll("[data-album-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.albumMode;
    if (state.mode === "existente") {
      const album = existingAlbums.find((item) => item.id === state.existingId) || existingAlbums[0];
      state.coverId = album.coverId;
    }
    renderAll();
  });
});

document.getElementById("album-existing-select")?.addEventListener("change", (event) => {
  state.existingId = event.target.value;
  const album = existingAlbums.find((item) => item.id === state.existingId) || existingAlbums[0];
  state.coverId = album.coverId;
  renderAll();
});

document.getElementById("album-title")?.addEventListener("input", (event) => {
  state.title = event.target.value;
  renderPreview();
});

document.getElementById("album-dedication")?.addEventListener("input", (event) => {
  state.dedication = event.target.value;
  renderPreview();
});

document.getElementById("album-format")?.addEventListener("change", (event) => {
  state.format = event.target.value;
  renderPrice();
});

document.getElementById("album-quantity")?.addEventListener("change", (event) => {
  state.quantity = Number(event.target.value);
  renderPrice();
});

document.getElementById("album-cover-picker")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-album-cover]");
  if (!button) return;
  state.coverId = button.dataset.albumCover;
  renderAll();
});

trackBox?.addEventListener("change", (event) => {
  const input = event.target.closest("input[data-track]");
  if (!input) return;
  if (input.checked && !state.selected.includes(input.dataset.track)) state.selected.push(input.dataset.track);
  if (!input.checked) state.selected = state.selected.filter((id) => id !== input.dataset.track);
  renderAll();
});

trackBox?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-move]");
  if (!button) return;
  const index = state.selected.indexOf(button.dataset.move);
  const next = index + Number(button.dataset.dir);
  if (index < 0 || next < 0 || next >= state.selected.length) return;
  const copy = [...state.selected];
  [copy[index], copy[next]] = [copy[next], copy[index]];
  state.selected = copy;
  renderAll();
});

document.querySelectorAll("[data-tienda-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.tiendaTab;
    document.querySelectorAll("[data-tienda-tab]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    const merch = document.getElementById("panel-estampado");
    const album = document.getElementById("panel-album");
    if (merch) merch.hidden = tab !== "estampado";
    if (album) album.hidden = tab !== "album";
  });
});

document.getElementById("print-album")?.addEventListener("click", () => {
  if (!currentAlbum().tracks.length) {
    setStatus("Elige al menos una obra antes de imprimir la carátula.");
    return;
  }
  setStatus("");
  document.body.dataset.print = "album";
  window.print();
});

document.getElementById("quote-album")?.addEventListener("click", () => {
  const album = currentAlbum();
  if (!album.tracks.length) {
    setStatus("Elige al menos una obra antes de cotizar la edición.");
    return;
  }
  const q = quote();
  const text = [
    "Hola José, quiero cotizar una edición física desde tu sitio.",
    `Álbum: ${album.title}`,
    `Portada: ${album.cover.title}`,
    "Tracklist:",
    ...album.tracks.map((track, index) => `${index + 1}. ${track}`),
    album.dedication ? `Dedicatoria: ${album.dedication}` : "",
    `Formato: ${q.format.label}`,
    `Cantidad: ${state.quantity}`,
    `Valor referencial estimado: ${clp(q.total)}`,
    priceNote,
  ]
    .filter(Boolean)
    .join("\n");
  window.open(`https://wa.me/56988300774?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  setStatus("Se abrió WhatsApp con el resumen de la cotización.");
});

window.addEventListener("afterprint", () => {
  if (document.body.dataset.print === "album") delete document.body.dataset.print;
});

const coverPicker = document.getElementById("album-cover-picker");
if (coverPicker) {
  coverPicker.innerHTML = covers
    .map(
      (item) => `
        <button class="cover-pick" type="button" data-album-cover="${item.id}" aria-pressed="false">
          <img src="${item.cover}" alt="Portada de ${item.title}" />
          <span>${item.title}</span>
        </button>
      `
    )
    .join("");
}

renderAll();
