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

const ARTIST_URL = "https://open.spotify.com/artist/1wSJoCZVV0dxXYnDJ26rXu";

const genreEditions = [
  {
    id: "rock",
    label: "Rock",
    title: "Rock & Metal — Edición de colección",
    playlistName: "Rock & Metal",
    playlistUrl: "https://open.spotify.com/playlist/6OPyadOBsclDOYZbH3HMRa",
    coverId: "creer",
    note: "Temas de José en su lista Rock & Metal de Spotify, listos para encargar.",
    tracks: [
      "Creer en Ti - Rock Sinfónico",
      "Enfermo de Amor - Metal Sinfónico",
      "Como te Digo",
      "Creer en Ti (Rock)",
      "Calma",
      "Enfermo de Amor",
      "Enfermo De Amor - Sinfónico",
      "Calma (pop metal)",
      "Enfermo de Amor (Rock Medieval)",
      "Enfermo de Amor (Opera)",
      "Enfermo de Amor (Opera pop)",
      "Enfermo de Amor (Classic pop)",
      "Magia",
    ],
  },
  {
    id: "jazz",
    label: "Jazz & Soul",
    title: "Jazz & Soul — Edición de colección",
    playlistName: "JAZZ & BLUES",
    playlistUrl: "https://open.spotify.com/playlist/6BMiiengThssGa5FGsY8YY",
    coverId: "si-supieras",
    note: "Temas de José en su lista JAZZ & BLUES. La playlist también reúne clásicos del género; el álbum físico lleva su catálogo.",
    tracks: [
      "Silencio (JazzTrapp)",
      "Puedo Creer en Ti (Jazz & Blues)",
      "Como te Digo",
      "Amargura -PoeHop",
      "Locura de Amor",
      "Amargura (Hip Soul)",
      "Como te Digo (blues 1950)",
      "Poema N1 Locura",
      "Como Te Digo (balada rock)",
      "Poema N2 Locura",
      "Poema N6 Locura",
      "Poema N5 Locura",
      "Magia",
      "Los Bienaventurados",
      "Si Supieras (Jazz Soul)",
    ],
  },
  {
    id: "hiphop",
    label: "Hip Hop",
    title: "Hip Hop — Edición de colección",
    playlistName: "Hip Hop y rap",
    playlistUrl: "https://open.spotify.com/playlist/77tJVlE4IL5fr2EHy9ZLib",
    coverId: "amargura",
    note: "Temas de José en su lista Hip Hop y rap. La playlist también incluye referentes del género; el álbum físico lleva su catálogo.",
    tracks: [
      "Jesús el gran YoSoY",
      "Odio",
      "Amargura (Hip Hop)",
      "Pienso en Ti (Latino)",
      "Magia -Latin Pop",
      "Odio (AntiPoema)",
      "Amargura (Rap)",
      "Amargura (AntiRap)",
      "Amargura -Traap",
      "Pienso en ti y me enamoro",
      "Amargura (Hip Soul)",
      "Pienso en Ti",
      "Amargura (PopHop)",
      "Magia (Traap)",
      "Pienso en Ti - Salsa romántica",
      "Magia (Latino)",
      "Amargura",
      "Magia",
      "Los Bienaventurados",
    ],
  },
  {
    id: "romances",
    label: "Romances / Poemas",
    title: "Mis Romances · Poemas — Edición de colección",
    playlistName: "POEMAS",
    playlistUrl: "https://open.spotify.com/playlist/28BjapsS8largPYM8eo8Iw",
    coverId: "enfermo",
    note: "Edición tipo Mis Romances, armada con su lista POEMAS de Spotify.",
    tracks: [
      "Silencio (JazzTrapp)",
      "Como te Digo",
      "Poema N6 Locura",
      "Magia (Traap)",
      "Amargura (Hip Soul)",
      "Creer en Ti",
      "La noche calla",
      "Amargura -PoeHop",
      "Enfermo de Amor (Rock)",
      "Odio (AntiPoema)",
      "Pienso en Ti (Latino)",
      "Puedo Creer en Ti (Jazz & Blues)",
      "Puedo Creer en Ti -Rock Medieval",
      "Como te Digo (blues 1950)",
      "Poema N1 Locura",
      "Odio",
      "Magia",
    ],
  },
  {
    id: "espiritual",
    label: "Espiritual",
    title: "Espiritual — Edición de colección",
    playlistName: "GospeL",
    playlistUrl: "https://open.spotify.com/playlist/5MNCIJzCM4ADNlGLWQnyYr",
    coverId: "bienaventurados",
    note: "Parte de su lista GospeL y suma alabanzas del catálogo para una edición espiritual completa.",
    tracks: [
      "Mirame Sin Palabras",
      "Si Supieras (Jazz Soul)",
      "Magia",
      "Los Bienaventurados",
      "Jesús el gran YoSoY",
      "Creer en Ti",
      "Delante de ti",
      "Delante de Ti",
      "El Alma se Hace Piel",
      "Ante tus ojos",
      "Mírame Aquí",
      "Fuego que Renueva",
      "Puedo Creer en Ti (Jazz & Blues)",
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
  mode: "genero",
  existingId: "bienaventurados",
  genreId: "rock",
  genreSelected: [],
  title: "Poemas Musicalizados — Edición Especial",
  coverId: "creer",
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

function currentGenre() {
  return genreEditions.find((item) => item.id === state.genreId) || genreEditions[0];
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
  if (state.mode === "genero") {
    const edition = currentGenre();
    return {
      title: edition.title,
      cover: coverById(state.coverId || edition.coverId),
      tracks: state.genreSelected,
      dedication: state.dedication.trim(),
      genre: edition,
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

function renderGenreGrid() {
  const grid = document.getElementById("album-genre-grid");
  if (!grid) return;
  grid.hidden = state.mode !== "genero";
  grid.innerHTML = genreEditions
    .map((edition) => {
      const pressed = edition.id === state.genreId ? "true" : "false";
      return `
        <button class="genre-edition-card" type="button" data-genre-edition="${edition.id}" aria-pressed="${pressed}">
          <p class="meta">${escapeHtml(edition.playlistName)}</p>
          <strong>${escapeHtml(edition.label)}</strong>
          <span>${edition.tracks.length} temas · listo para encargar</span>
        </button>
      `;
    })
    .join("");
}

function renderTracks() {
  if (!trackBox) return;
  if (state.mode === "genero") {
    const edition = currentGenre();
    const extras = catalog.filter((item) => !edition.tracks.includes(item.title));
    trackBox.innerHTML = `
      <p class="meta">Tracklist de la edición ${escapeHtml(edition.label)}</p>
      <div class="album-catalog">
        ${edition.tracks
          .map((track) => {
            const checked = state.genreSelected.includes(track) ? "checked" : "";
            return `
              <label class="poem-toggle album-toggle">
                <input type="checkbox" data-genre-track="${escapeHtml(track)}" ${checked} />
                <span>${escapeHtml(track)}</span>
              </label>
            `;
          })
          .join("")}
      </div>
      <p class="meta">Sumar otra obra del catálogo</p>
      <div class="album-catalog">
        ${extras
          .map((item) => {
            const checked = state.genreSelected.includes(item.title) ? "checked" : "";
            return `
              <label class="poem-toggle album-toggle">
                <input type="checkbox" data-genre-track="${escapeHtml(item.title)}" ${checked} />
                <span>${escapeHtml(item.title)}</span>
              </label>
            `;
          })
          .join("")}
      </div>
    `;
    return;
  }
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
  const genreNote = document.getElementById("album-genre-note");
  const genreLinks = document.getElementById("album-genre-links");
  const orderGenre = document.getElementById("order-genre-album");
  if (genreNote) {
    genreNote.hidden = state.mode !== "genero";
    if (state.mode === "genero") genreNote.textContent = currentGenre().note;
  }
  if (genreLinks) {
    genreLinks.hidden = state.mode !== "genero";
    if (state.mode === "genero") {
      const edition = currentGenre();
      genreLinks.innerHTML = `
        <a href="${edition.playlistUrl}" target="_blank" rel="noopener noreferrer">Escuchar ${escapeHtml(edition.playlistName)} en Spotify</a>
        ·
        <a href="${ARTIST_URL}" target="_blank" rel="noopener noreferrer">Perfil del artista</a>
      `;
    }
  }
  if (orderGenre) orderGenre.hidden = state.mode !== "genero";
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
  renderGenreGrid();
  renderTracks();
  renderPrice();
  renderPreview();
  syncControls();
}

function applyGenre(id) {
  const edition = genreEditions.find((item) => item.id === id) || genreEditions[0];
  state.genreId = edition.id;
  state.genreSelected = [...edition.tracks];
  state.coverId = edition.coverId;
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
    if (state.mode === "genero") applyGenre(state.genreId);
    renderAll();
  });
});

document.getElementById("album-genre-grid")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-genre-edition]");
  if (!button) return;
  applyGenre(button.dataset.genreEdition);
  renderAll();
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
  const genreInput = event.target.closest("input[data-genre-track]");
  if (genreInput) {
    const track = genreInput.getAttribute("data-genre-track");
    if (genreInput.checked && !state.genreSelected.includes(track)) state.genreSelected.push(track);
    if (!genreInput.checked) state.genreSelected = state.genreSelected.filter((item) => item !== track);
    renderAll();
    return;
  }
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

function albumOrderText(kind) {
  const album = currentAlbum();
  const q = quote();
  const edition = album.genre;
  return [
    kind === "encargar"
      ? "Hola José, quiero encargar un álbum por WhatsApp desde tu sitio."
      : "Hola José, quiero cotizar una edición física desde tu sitio.",
    edition ? `Edición de género: ${edition.label}` : "",
    `Álbum: ${album.title}`,
    `Portada: ${album.cover.title}`,
    edition ? `Lista Spotify: ${edition.playlistName}` : "",
    edition ? edition.playlistUrl : "",
    `Artista: ${ARTIST_URL}`,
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
}

document.getElementById("quote-album")?.addEventListener("click", () => {
  const album = currentAlbum();
  if (!album.tracks.length) {
    setStatus("Elige al menos una obra antes de cotizar la edición.");
    return;
  }
  window.open(`https://wa.me/56988300774?text=${encodeURIComponent(albumOrderText("cotizar"))}`, "_blank", "noopener,noreferrer");
  setStatus("Se abrió WhatsApp con el resumen de la cotización.");
});

document.getElementById("order-genre-album")?.addEventListener("click", () => {
  const album = currentAlbum();
  if (!album.tracks.length) {
    setStatus("Elige al menos una obra antes de encargar el álbum.");
    return;
  }
  window.open(`https://wa.me/56988300774?text=${encodeURIComponent(albumOrderText("encargar"))}`, "_blank", "noopener,noreferrer");
  setStatus("Se abrió WhatsApp con el álbum, el tracklist y la dedicatoria.");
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

applyGenre(state.genreId);
renderAll();
