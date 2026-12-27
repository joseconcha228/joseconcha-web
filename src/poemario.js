import QRCode from "qrcode";
import catalogData from "./distrokid-catalog.json";

const LYRIC_PENDING = "Letra próximamente";
const ARTIST_URL = "https://open.spotify.com/artist/1wSJoCZVV0dxXYnDJ26rXu";
const BOOK_EPIGRAPH = "Cada poema es un arte, un trozo de alma hecho canción.";

const ALBUM_ORDER = [
  "Los Bienaventurados",
  "Enfermo De Amor",
  "Creer en Ti",
  "Josefa Isabel",
  "Amargura",
  "Locura",
  "Si Supieras",
  "Puedo Creer en Ti (Jazz & Blues)",
  "Jesús el gran YoSoY",
  "Mírame Aquí",
  "Mirame aquí -Pop",
  "Mirame Sin Palabras",
  "El Alma se Hace Piel",
  "Odio (AntiPoema)",
  "Odio",
  "Calma",
  "Como te Digo",
  "Poema Pienso en Ti",
  "Ante tus ojos",
  "Delante de ti",
  "Delante de Ti",
  "Delante de ti (Official)",
  "Delante de Ti (Gospel Blues)",
  "Delante de Ti (Pop Soul)",
  "Jesús Mírame",
  "Mírame y Tócame",
  "Fuego que Renueva",
  "Amargura -PoeHop",
  "Enfermo de Amor -Poema",
  "Enfermo de Amor (Rock)",
  "La noche calla",
  "Odio (Hip Pop)",
  "Puedo Creer en Ti -Metal",
  "Puedo Creer en Ti -Rock Medieval",
  "Silencio",
  "Silencio (JazzTrapp)",
];

const ALBUM_COVERS = {
  Amargura: "/covers/amargura.jpg",
  "Amargura -PoeHop": "/covers/amargura-poehop.jpg",
  "Ante tus ojos": "/covers/ante-tus-ojos.jpg",
  Calma: "/covers/calma.jpg",
  "Como te Digo": "/covers/como-te-digo.jpg",
  "Creer en Ti": "/covers/creer.jpg",
  "Delante de ti": "/covers/delante-de-ti.jpg",
  "Delante de Ti": "/covers/delante-de-ti.jpg",
  "Delante de Ti (Gospel Blues)": "/covers/delante-de-ti-gospel-blues.jpg",
  "Delante de ti (Official)": "/covers/delante-de-ti-official.jpg",
  "Delante de Ti (Pop Soul)": "/covers/delante-de-ti-pop-soul.jpg",
  "El Alma se Hace Piel": "/covers/alma-piel.jpg",
  "Enfermo De Amor": "/covers/enfermo.jpg",
  "Enfermo de Amor (Rock)": "/covers/enfermo-de-amor-rock.jpg",
  "Enfermo de Amor -Poema": "/covers/enfermo-de-amor-poema.jpg",
  "Fuego que Renueva": "/covers/fuego-que-renueva.jpg",
  "Jesús el gran YoSoY": "/covers/yosoy.jpg",
  "Jesús Mírame": "/covers/jesus-mirame.jpg",
  "Josefa Isabel": "/covers/josefa.jpg",
  "La noche calla": "/covers/la-noche-calla.jpg",
  Locura: "/covers/locura.jpg",
  "Los Bienaventurados": "/covers/bienaventurados.jpg",
  "Mírame Aquí": "/covers/mirame-aqui.jpg",
  "Mirame aquí -Pop": "/covers/mirame-aqui.jpg",
  "Mirame Sin Palabras": "/covers/mirame-sin.jpg",
  "Mírame y Tócame": "/covers/mirame-y-tocame.jpg",
  Odio: "/covers/odio.jpg",
  "Odio (AntiPoema)": "/covers/odio-antipoema.jpg",
  "Odio (Hip Pop)": "/covers/odio-hip-pop.jpg",
  "Poema Pienso en Ti": "/covers/poema-pienso-en-ti.jpg",
  "Puedo Creer en Ti (Jazz & Blues)": "/covers/puedo-creer.jpg",
  "Puedo Creer en Ti -Metal": "/covers/puedo-creer-en-ti-metal.jpg",
  "Puedo Creer en Ti -Rock Medieval": "/covers/puedo-creer-en-ti-rock-medieval.jpg",
  "Si Supieras": "/covers/si-supieras.jpg",
  Silencio: "/covers/silencio.jpg",
  "Silencio (JazzTrapp)": "/covers/silencio-jazztrapp.jpg",
};

const works = catalogData.tracks.map((track, index) => {
  const lyric =
    track.lyric_id === null || track.lyric_id === undefined
      ? null
      : catalogData.lyrics[track.lyric_id] ?? null;
  return {
    id: `dk-${index}`,
    index,
    title: track.title,
    album: track.album,
    hyperfollow_url: track.hyperfollow_url,
    spotify_url: track.spotify_url,
    lyric_id: track.lyric_id,
    lyric,
    hasLyric: Boolean(lyric),
  };
});

const principalIds = new Set();
const seenLyrics = new Set();
for (const work of works) {
  if (!work.hasLyric) {
    principalIds.add(work.id);
    continue;
  }
  if (!seenLyrics.has(work.lyric_id)) {
    seenLyrics.add(work.lyric_id);
    principalIds.add(work.id);
  }
}

const state = {
  selected: new Set(["dk-0", "dk-8", "dk-66"]),
  texts: Object.fromEntries(works.map((work) => [work.id, defaultLyric(work)])),
  title: "",
  recipient: "",
  sender: "",
  occasion: "Libre",
  tone: "Poético",
  dedication: "",
  giftView: false,
  catalogView: "principal",
  query: "",
};

const catalog = document.getElementById("poem-catalog");
const editorList = document.getElementById("poem-editor-list");
const bookPreview = document.getElementById("book-preview");
const bookPrint = document.getElementById("book-print");
const status = document.getElementById("poem-status");
const titleInput = document.getElementById("book-title");
const recipientInput = document.getElementById("book-recipient");
const senderInput = document.getElementById("book-sender");
const occasionInput = document.getElementById("book-occasion");
const toneInput = document.getElementById("book-tone");
const dedicationInput = document.getElementById("book-dedication");
const searchInput = document.getElementById("poem-search");
const catalogCount = document.getElementById("poem-catalog-count");

const qrCache = new Map();

function defaultLyric(work) {
  return work.hasLyric ? work.lyric : LYRIC_PENDING;
}

function workById(id) {
  return works.find((work) => work.id === id);
}

function selectedWorks() {
  return works.filter((work) => state.selected.has(work.id));
}

function defaultTitle() {
  const who = state.recipient.trim() || "[Destinatario]";
  return `Antología para ${who} — José Concha`;
}

function bookTitle() {
  return state.title.trim() || defaultTitle();
}

function setStatus(message) {
  if (status) status.textContent = message;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function lyricHtml(text) {
  return escapeHtml(text).replaceAll("\n", "<br />");
}

function normalize(value) {
  return String(value)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function songUrl(work) {
  return work.spotify_url || work.hyperfollow_url || ARTIST_URL;
}

function shirtSongUrl(work) {
  return work?.spotify_url || work?.hyperfollow_url || ARTIST_URL;
}

function qrTarget(work) {
  return work.hyperfollow_url || songUrl(work);
}

function albumCover(album) {
  return ALBUM_COVERS[album] || "/covers/si-supieras.jpg";
}

function albumRank(album) {
  const index = ALBUM_ORDER.indexOf(album);
  return index === -1 ? ALBUM_ORDER.length + 1 : index;
}

function visibleCatalogWorks() {
  const query = normalize(state.query.trim());
  return works.filter((work) => {
    if (state.catalogView === "principal" && !principalIds.has(work.id)) return false;
    if (state.catalogView === "lyrics" && !work.hasLyric) return false;
    if (!query) return true;
    return normalize(`${work.title} ${work.album}`).includes(query);
  });
}

function groupedAlbums(list) {
  const groups = new Map();
  list.forEach((work) => {
    if (!groups.has(work.album)) groups.set(work.album, []);
    groups.get(work.album).push(work);
  });
  return [...groups.entries()].sort((a, b) => albumRank(a[0]) - albumRank(b[0]) || a[0].localeCompare(b[0], "es"));
}

function qrMarkup(work) {
  const target = qrTarget(work);
  const svg = qrCache.get(target) || "";
  return `
    <a class="poem-qr-link" href="${escapeHtml(songUrl(work))}" target="_blank" rel="noopener noreferrer" aria-label="Escuchar ${escapeHtml(work.title)}">
      <figure class="poem-qr" data-qr-url="${escapeHtml(target)}">
        ${svg}
        <figcaption>Escanea para escuchar</figcaption>
      </figure>
    </a>
  `;
}

function listenLinks(work) {
  const url = songUrl(work);
  const platforms = work.hyperfollow_url || ARTIST_URL;
  return `
    <div class="poem-listen-links">
      <a class="btn btn-gold poem-listen-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Escuchar canción</a>
      <button class="btn poem-share-btn" type="button" data-share-work="${escapeHtml(work.id)}">Compartir extracto</button>
      <a href="${escapeHtml(platforms)}" target="_blank" rel="noopener noreferrer">Todas las plataformas</a>
    </div>
  `;
}

function poemCard(work) {
  const checked = state.selected.has(work.id) ? "checked" : "";
  const lyricBlock = work.hasLyric
    ? `<p class="poem-lyric">${lyricHtml(work.lyric)}</p>`
    : `<p class="poem-pending">${LYRIC_PENDING}</p>`;
  return `
    <article class="poem-entry" data-work-id="${work.id}">
      <div class="poem-copy">
        <p class="meta">${escapeHtml(work.album)} · 2026</p>
        <h3><a href="${escapeHtml(songUrl(work))}" target="_blank" rel="noopener noreferrer">${escapeHtml(work.title)}</a></h3>
        ${lyricBlock}
        <div class="poem-listen">
          ${qrMarkup(work)}
          ${listenLinks(work)}
        </div>
      </div>
      <label class="poem-toggle">
        <input type="checkbox" data-work="${work.id}" ${checked} />
        <span>Incluir en el libro</span>
      </label>
    </article>
  `;
}

function renderCatalog() {
  if (!catalog) return;
  const visible = visibleCatalogWorks();
  if (catalogCount) {
    const lyricCount = works.filter((work) => work.hasLyric).length;
    catalogCount.textContent =
      state.catalogView === "principal"
        ? `${visible.length} poemas principales, ordenados por álbum · ${lyricCount} versiones con letra en el catálogo completo`
        : `${visible.length} de ${state.catalogView === "lyrics" ? lyricCount : works.length} temas`;
  }
  if (!visible.length) {
    catalog.innerHTML = `<p class="section-lead">No hay poemas que coincidan con esa búsqueda.</p>`;
    return;
  }
  catalog.innerHTML = groupedAlbums(visible)
    .map(([album, albumWorks], index) => {
      const chapter = String(index + 1).padStart(2, "0");
      return `
        <section class="album-chapter" id="album-${escapeHtml(album).replaceAll(" ", "-")}">
          <header class="album-chapter-head">
            <img src="${escapeHtml(albumCover(album))}" alt="Portada de ${escapeHtml(album)}" />
            <div>
              <p class="meta">Capítulo ${chapter} · 2026</p>
              <h3>${escapeHtml(album)}</h3>
              <p>${albumWorks.length} ${albumWorks.length === 1 ? "poema" : "poemas"} · cada uno abre su canción</p>
              <a class="poem-album-link" href="${escapeHtml(albumWorks[0].spotify_url || ARTIST_URL)}" target="_blank" rel="noopener noreferrer">Escuchar el álbum</a>
            </div>
          </header>
          <div class="album-chapter-tracks">
            ${albumWorks.map((work) => poemCard(work)).join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderEditor() {
  if (!editorList) return;
  const chosen = selectedWorks();
  if (!chosen.length) {
    editorList.innerHTML = `<p class="section-lead">Elige al menos una obra para armar el libro.</p>`;
    return;
  }
  editorList.innerHTML = chosen
    .map(
      (work) => `
        <label class="poem-edit">
          <span>${escapeHtml(work.title)}</span>
          <textarea data-text="${work.id}" rows="8">${escapeHtml(state.texts[work.id] || defaultLyric(work))}</textarea>
        </label>
      `
    )
    .join("");
}

function bookMarkup() {
  const chosen = selectedWorks();
  const dedication = state.dedication.trim();
  const pages = groupedAlbums(chosen)
    .map(([album, albumWorks]) => {
      const chapterHead = `
        <article class="book-page book-chapter">
          <p class="meta">Capítulo · 2026</p>
          <h3>${escapeHtml(album)}</h3>
          <p class="book-verse">${escapeHtml(BOOK_EPIGRAPH)}</p>
        </article>
      `;
      const poems = albumWorks
        .map((work) => {
          const text = state.texts[work.id] || defaultLyric(work);
          const lyricClass = work.hasLyric || text !== LYRIC_PENDING ? "book-verse" : "book-verse poem-pending";
          return `
            <article class="book-page">
              <p class="meta">${escapeHtml(work.album)}</p>
              <h3>${escapeHtml(work.title)}</h3>
              ${
                dedication
                  ? `<p class="book-page-dedication">${escapeHtml(dedication).replaceAll("\n", "<br />")}</p>`
                  : ""
              }
              <p class="${lyricClass}">${lyricHtml(text)}</p>
              <div class="book-listen">
                ${qrMarkup(work)}
                <p class="book-links">
                  <a href="${escapeHtml(songUrl(work))}">Escuchar canción</a><br />
                  <button class="btn poem-share-btn no-print" type="button" data-share-work="${escapeHtml(work.id)}">Compartir extracto</button><br />
                  ${escapeHtml(songUrl(work))}<br />
                  ${escapeHtml(qrTarget(work))}
                </p>
              </div>
            </article>
          `;
        })
        .join("");
      return chapterHead + poems;
    })
    .join("");

  return `
    <article class="book-page book-cover">
      <p class="meta">Libro de poemas</p>
      <h3>${escapeHtml(bookTitle())}</h3>
      <p>José Concha</p>
      <p class="gold-rule" aria-hidden="true"></p>
      <p class="book-verse">${escapeHtml(BOOK_EPIGRAPH)}</p>
      <p>${escapeHtml(state.recipient ? `Para ${state.recipient}` : "Para quien recibe este libro")}</p>
      <p>${escapeHtml(state.sender ? `De parte de ${state.sender}` : "")}</p>
    </article>
    <article class="book-page book-dedication">
      <p class="meta">${escapeHtml(state.occasion)}</p>
      <h3>Dedicatoria</h3>
      <p class="book-verse">${escapeHtml(state.dedication || "Escribe o genera una dedicatoria para esta ocasión.").replaceAll("\n", "<br />")}</p>
    </article>
    ${pages || `<article class="book-page"><p>Selecciona obras para completar el libro.</p></article>`}
  `;
}

function renderBook() {
  const markup = bookMarkup();
  if (bookPreview) bookPreview.innerHTML = markup;
  if (bookPrint) bookPrint.innerHTML = markup;
  const gift = document.getElementById("gift-book");
  if (gift) {
    gift.hidden = !state.giftView;
    gift.innerHTML = state.giftView
      ? `<p class="section-kicker">Libro dedicado</p><h2>${escapeHtml(bookTitle())}</h2><p class="section-lead">${escapeHtml(BOOK_EPIGRAPH)}</p>${markup}`
      : "";
  }
  document.getElementById("poemario")?.classList.toggle("is-gift", state.giftView);
}

function syncFields() {
  if (titleInput && document.activeElement !== titleInput) {
    titleInput.placeholder = defaultTitle();
    if (!state.title) titleInput.value = "";
  }
  if (recipientInput) recipientInput.value = state.recipient;
  if (senderInput) senderInput.value = state.sender;
  if (occasionInput) occasionInput.value = state.occasion;
  if (toneInput) toneInput.value = state.tone;
  if (dedicationInput && document.activeElement !== dedicationInput) {
    dedicationInput.value = state.dedication;
  }
  if (titleInput && document.activeElement !== titleInput) titleInput.value = state.title;
  if (searchInput && document.activeElement !== searchInput) searchInput.value = state.query;
}

function renderAll() {
  renderCatalog();
  renderEditor();
  renderBook();
  syncFields();
}

function dedicationText() {
  const who = state.recipient.trim() || "ti";
  const from = state.sender.trim() || "quien te quiere";
  const titles = selectedWorks()
    .map((work) => work.title)
    .slice(0, 4);
  const list = titles.length ? titles.join(", ") : "estas canciones";
  const occasion = state.occasion;
  const tone = state.tone;

  const openings = {
    Poético: `Para ${who}, dejo estas páginas como se deja una luz encendida: sin prisa, para que la leas cuando el día baje.`,
    Espiritual: `Para ${who}, que estas palabras y estas alabanzas te acompañen con fe, esperanza y la presencia de Dios.`,
    Cercano: `Para ${who}, con cariño sencillo y de verdad. Quise regalarte algo que se pueda leer y también escuchar.`,
    Solemne: `Para ${who}, en esta ocasión de ${occasion.toLowerCase()}, ofrezco este poemario con respeto y gratitud.`,
  };

  const occasionLines = {
    Cumpleaños: `Que este nuevo año te encuentre con música cerca y con gente que te cuide.`,
    "Fe y Esperanza": `Que la fe no se apague y la esperanza tenga dónde apoyarse.`,
    "Día de la Madre": `Gracias por el cuidado de todos los días, ese que no siempre se dice en voz alta.`,
    Gratitud: `Este libro es una forma de decir gracias, sin apuro y con el corazón abierto.`,
    Consuelo: `Si el día pesa, que alguna de estas páginas te haga compañía.`,
    Aniversario: `Que lo vivido siga teniendo melodía, y que lo que viene encuentre su voz.`,
    Libre: `Que este regalo llegue a tiempo y se quede contigo.`,
  };

  return [
    openings[tone] || openings.Poético,
    occasionLines[occasion] || occasionLines.Libre,
    `Elegí ${list}, de José Concha, para que puedas leerlas y escucharlas.`,
    `Con afecto, ${from}.`,
  ].join("\n\n");
}

function shareUrl() {
  const params = new URLSearchParams();
  params.set("libro", "1");
  params.set("obras", selectedWorks().map((work) => work.id).join(","));
  if (state.recipient) params.set("para", state.recipient);
  if (state.sender) params.set("de", state.sender);
  params.set("titulo", bookTitle());
  if (state.occasion) params.set("ocasion", state.occasion);
  if (state.dedication) params.set("dedicatoria", state.dedication);
  selectedWorks().forEach((work) => {
    const text = state.texts[work.id];
    if (text && text !== defaultLyric(work)) params.set(`t_${work.id}`, text);
  });
  const url = new URL(window.location.href);
  url.hash = `poemario?${params.toString()}`;
  return url.toString();
}

function readSharedBook() {
  const hash = window.location.hash.replace(/^#/, "");
  const query = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1) : window.location.search.slice(1);
  const params = new URLSearchParams(query);
  if (params.get("libro") !== "1") return false;
  const ids = (params.get("obras") || "")
    .split(",")
    .map((id) => id.trim())
    .filter((id) => workById(id));
  if (ids.length) state.selected = new Set(ids);
  state.recipient = params.get("para") || "";
  state.sender = params.get("de") || "";
  state.title = params.get("titulo") || "";
  state.occasion = params.get("ocasion") || "Libre";
  state.dedication = params.get("dedicatoria") || "";
  ids.forEach((id) => {
    const custom = params.get(`t_${id}`);
    if (custom) state.texts[id] = custom;
  });
  state.giftView = true;
  return true;
}

async function buildQrCache() {
  const urls = [...new Set(works.map((work) => qrTarget(work)))];
  await Promise.all(
    urls.map(async (url) => {
      const svg = await QRCode.toString(url, {
        type: "svg",
        errorCorrectionLevel: "M",
        margin: 1,
        color: { dark: "#000000", light: "#ffffff" },
        width: 256,
      });
      qrCache.set(url, svg);
    })
  );
}

catalog?.addEventListener("change", (event) => {
  const input = event.target.closest("input[data-work]");
  if (!input) return;
  if (input.checked) state.selected.add(input.dataset.work);
  else state.selected.delete(input.dataset.work);
  state.giftView = false;
  renderAll();
});

editorList?.addEventListener("input", (event) => {
  const area = event.target.closest("textarea[data-text]");
  if (!area) return;
  state.texts[area.dataset.text] = area.value;
  renderBook();
});

function bindField(input, key) {
  input?.addEventListener("input", () => {
    state[key] = input.value;
    state.giftView = false;
    if (key === "recipient" && titleInput) titleInput.placeholder = defaultTitle();
    renderBook();
  });
}

bindField(titleInput, "title");
bindField(recipientInput, "recipient");
bindField(senderInput, "sender");
bindField(occasionInput, "occasion");
bindField(toneInput, "tone");
bindField(dedicationInput, "dedication");

searchInput?.addEventListener("input", () => {
  state.query = searchInput.value;
  renderCatalog();
});

document.querySelectorAll("[data-poem-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.catalogView = button.getAttribute("data-poem-view") || "principal";
    document.querySelectorAll("[data-poem-view]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderCatalog();
  });
});

document.getElementById("dedication-assist")?.addEventListener("click", () => {
  state.dedication = dedicationText();
  if (dedicationInput) dedicationInput.value = state.dedication;
  renderBook();
  setStatus("Dedicatoria lista. Puedes pulirla antes de compartir o imprimir.");
});

document.getElementById("copy-book-link")?.addEventListener("click", async () => {
  const url = shareUrl();
  try {
    await navigator.clipboard.writeText(url);
    setStatus("Enlace del poemario copiado.");
  } catch {
    setStatus(url);
  }
});

document.getElementById("share-book-whatsapp")?.addEventListener("click", () => {
  const text = [
    bookTitle(),
    state.recipient ? `Para: ${state.recipient}` : "",
    state.sender ? `De parte de: ${state.sender}` : "",
    state.dedication,
    shareUrl(),
  ]
    .filter(Boolean)
    .join("\n\n");
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

document.getElementById("preview-book")?.addEventListener("click", () => {
  state.giftView = true;
  renderBook();
  document.getElementById("gift-book")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("print-book")?.addEventListener("click", async () => {
  if (!qrCache.size) await buildQrCache();
  renderBook();
  document.body.dataset.print = "book";
  window.print();
});

document.getElementById("edit-gift-book")?.addEventListener("click", () => {
  state.giftView = false;
  renderAll();
  document.getElementById("poemario")?.scrollIntoView({ behavior: "smooth" });
});

window.addEventListener("afterprint", () => {
  if (document.body.dataset.print === "book") delete document.body.dataset.print;
});

const shareDialog = document.getElementById("share-dialog");
const shareCanvas = document.getElementById("share-canvas");
const shareStanza = document.getElementById("share-stanza");
const shareExcerpt = document.getElementById("share-excerpt");
const shareStatus = document.getElementById("share-status");
const shareSongMeta = document.getElementById("share-song-meta");
const shareState = {
  work: null,
  mode: "extracto",
  format: "square",
  garment: "obsidiana",
  size: "M",
  placement: "frente",
  seal: true,
  songQr: true,
  photoSource: "cover",
  photoUrl: "",
  dedication: "",
  excerpt: "",
  phrase: "",
  textMode: "verso",
};

const sharePlacements = {
  frente: "Frente",
  espalda: "Espalda",
  ambos: "Frente y espalda",
};

function setShareStatus(message) {
  if (shareStatus) shareStatus.textContent = message;
}

function lyricStanzas(work) {
  const text = (state.texts[work.id] || defaultLyric(work) || "").trim();
  const blocks = text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  if (blocks.length) return blocks;
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  if (!lines.length) return [work.title];
  const chunks = [];
  for (let i = 0; i < lines.length; i += 4) chunks.push(lines.slice(i, i + 4).join("\n"));
  return chunks;
}

function signatureIndex(stanzas) {
  let best = 0;
  let score = -1;
  stanzas.forEach((stanza, index) => {
    const lines = stanza.split("\n").map((line) => line.trim()).filter(Boolean);
    const repeated = lines.length - new Set(lines.map((line) => line.toLowerCase())).size;
    const chorus = /[!¡]|coro|estribillo/i.test(stanza) ? 2 : 0;
    const value = repeated * 3 + chorus + (stanza.length > 40 && stanza.length < 220 ? 1 : 0);
    if (value > score) {
      score = value;
      best = index;
    }
  });
  return best;
}

function featuredParts() {
  const verse = shareState.excerpt.trim();
  const phrase = shareState.phrase.trim();
  if (shareState.textMode === "frase" && phrase) return { verse: "", phrase };
  if (shareState.textMode === "ambos" && phrase && verse) return { verse, phrase };
  if (shareState.textMode === "ambos" && phrase) return { verse: "", phrase };
  return { verse, phrase: "" };
}

function featuredText() {
  const { verse, phrase } = featuredParts();
  if (verse && phrase) return `${verse}\n\n${phrase}`;
  return phrase || verse;
}

function clipLines(lines, maxLines) {
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, Math.max(1, maxLines));
  const last = kept[kept.length - 1] || "";
  kept[kept.length - 1] = `${last.replace(/[.…]+$/, "")}…`;
  return kept;
}

function layoutFeaturedLines(ctx, maxWidth, maxLines) {
  const { verse, phrase } = featuredParts();
  if (verse && phrase) {
    const phraseLines = wrapCanvasText(ctx, phrase, maxWidth);
    const reserved = Math.min(phraseLines.length, Math.max(1, maxLines - 2)) + 1;
    const verseBudget = Math.max(1, maxLines - reserved);
    const verseLines = clipLines(wrapCanvasText(ctx, verse, maxWidth), verseBudget);
    const roomForPhrase = Math.max(1, maxLines - verseLines.length - 1);
    const fittedPhrase = clipLines(phraseLines, roomForPhrase);
    return {
      lines: [...verseLines, "", ...fittedPhrase],
      phraseFrom: verseLines.length + 1,
    };
  }
  return {
    lines: clipLines(wrapCanvasText(ctx, featuredText(), maxWidth), maxLines),
    phraseFrom: phrase ? 0 : -1,
  };
}

function syncShareTextMode() {
  document.querySelectorAll("[data-share-text]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-share-text") === shareState.textMode));
  });
}

function shareCaption() {
  const work = shareState.work;
  if (!work) return "";
  return [`“${featuredText()}”`, `${work.title} — José Concha`, songUrl(work), "https://www.joseconcha.cl"].join("\n\n");
}

function wrapCanvasText(ctx, text, maxWidth) {
  const lines = [];
  String(text)
    .split("\n")
    .forEach((paragraph) => {
      const words = paragraph.split(/\s+/).filter(Boolean);
      if (!words.length) {
        lines.push("");
        return;
      }
      let line = "";
      words.forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      });
      if (line) lines.push(line);
    });
  return lines;
}

function loadShareImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

async function artworkImage() {
  const work = shareState.work;
  if (shareState.mode === "cuadro" && shareState.photoSource === "upload" && shareState.photoUrl) {
    return loadShareImage(shareState.photoUrl);
  }
  return loadShareImage(albumCover(work.album));
}

function drawGoldFrame(ctx, x, y, w, h) {
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
}

async function qrImageFor(url) {
  const dataUrl = await QRCode.toDataURL(url, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 280,
    color: { dark: "#1a1612", light: "#f5f1e8" },
  });
  return loadShareImage(dataUrl);
}

function drawAuthorSeal(ctx, x, y, ivory, compact) {
  const radius = compact ? 40 : 56;
  ctx.save();
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius - 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#d4af37";
  ctx.font = `500 ${compact ? 28 : 36}px Cinzel, serif`;
  ctx.textAlign = "center";
  ctx.fillText("JC", x, y + (compact ? 8 : 11));
  ctx.font = `500 ${compact ? 20 : 24}px Cinzel, serif`;
  ctx.fillStyle = ivory ? "#8a6a22" : "#e5c76b";
  ctx.fillText("JOSÉ CONCHA", x, y + radius + 24);
  ctx.font = `500 ${compact ? 16 : 18}px Cinzel, serif`;
  ctx.fillText("EDICIÓN DE AUTOR", x, y + radius + 44);
  ctx.restore();
}

function drawShirtShape(ctx, ox, oy, scale, ivory) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);
  ctx.fillStyle = ivory ? "#f3efe6" : "#0c0c0e";
  ctx.beginPath();
  ctx.moveTo(110, 100);
  ctx.lineTo(300, 0);
  ctx.lineTo(440, 100);
  ctx.lineTo(660, 100);
  ctx.lineTo(860, 0);
  ctx.lineTo(1050, 100);
  ctx.lineTo(960, 340);
  ctx.lineTo(860, 290);
  ctx.lineTo(860, 1500);
  ctx.lineTo(100, 1500);
  ctx.lineTo(100, 290);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ivory ? "#d9d0c0" : "#2a2a30";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();
}

async function drawPoleraMockup(ctx, w, h, image, work, ivory) {
  const views =
    shareState.placement === "ambos" ? ["frente", "espalda"] : [shareState.placement === "espalda" ? "espalda" : "frente"];
  const pair = views.length > 1;
  const scale = pair ? 0.7 : 0.96;
  const shirtW = 1050 * scale;
  const startX = pair ? (w - shirtW * 2 - 36) / 2 : (w - shirtW) / 2;
  const top = pair ? 90 : 70;
  const qr = shareState.songQr ? await qrImageFor(shirtSongUrl(work)) : null;

  views.forEach((view, index) => {
    const ox = startX + index * (shirtW + 40);
    drawShirtShape(ctx, ox, top, scale, ivory);
    const back = view === "espalda";
    const art = (back ? 280 : 250) * (pair ? 0.92 : 1);
    const artX = ox + (shirtW - art) / 2;
    const artY = top + (back ? 250 : 280) * scale + (pair ? 20 : 40);
    if (!back || shareState.placement === "espalda") {
      ctx.drawImage(image, artX, artY, art, art);
      drawGoldFrame(ctx, artX, artY, art, art);
    }
    ctx.textAlign = "center";
    const textTop = !back || shareState.placement === "espalda" ? artY + art + 36 : top + 320 * scale;
    const maxWidth = shirtW * 0.62;
    ctx.font = `italic 500 ${pair ? 22 : 32}px 'Playfair Display', serif`;
    const layout = layoutFeaturedLines(ctx, maxWidth, back ? (pair ? 8 : 10) : pair ? 4 : 6);
    layout.lines.forEach((line, lineIndex) => {
      const phraseLine = layout.phraseFrom >= 0 && lineIndex >= layout.phraseFrom;
      ctx.fillStyle = phraseLine ? "#d4af37" : ivory ? "#1a1612" : "#f5f1e8";
      ctx.fillText(line, ox + shirtW / 2, textTop + lineIndex * (pair ? 28 : 38));
    });
    if (shareState.seal) {
      drawAuthorSeal(ctx, ox + shirtW * 0.30, top + 1188 * scale, ivory, pair);
    }
    if (qr) {
      const qrSize = pair ? 92 : 128;
      const qrX = ox + shirtW * 0.64;
      const qrY = top + 1168 * scale;
      ctx.fillStyle = "#f5f1e8";
      ctx.fillRect(qrX - 6, qrY - 6, qrSize + 12, qrSize + 12);
      ctx.strokeStyle = "#d4af37";
      ctx.lineWidth = 2;
      ctx.strokeRect(qrX - 6, qrY - 6, qrSize + 12, qrSize + 12);
      ctx.drawImage(qr, qrX, qrY, qrSize, qrSize);
    }
    ctx.fillStyle = "#d4af37";
    ctx.font = "500 16px Cinzel, serif";
    ctx.fillText(back ? "ESPALDA" : "FRENTE", ox + shirtW / 2, top + 1428 * scale);
    ctx.fillStyle = ivory ? "#5c4a28" : "#c9c2b4";
    ctx.font = "500 14px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`Talla ${shareState.size}`, ox + shirtW / 2, top + 1452 * scale);
  });
  ctx.textAlign = "left";
}

async function renderShareCanvas() {
  if (!shareCanvas || !shareState.work) return;
  await document.fonts.ready;
  const work = shareState.work;
  const image = await artworkImage();
  const ctx = shareCanvas.getContext("2d");
  const story = shareState.mode === "extracto" && shareState.format === "story";
  const printSheet = shareState.mode !== "extracto";
  shareCanvas.width = story ? 1080 : printSheet ? 1600 : 1080;
  shareCanvas.height = story ? 1920 : shareState.mode === "polera" ? 1680 : printSheet ? 2000 : 1080;
  const w = shareCanvas.width;
  const h = shareCanvas.height;

  ctx.fillStyle = "#070709";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(212, 175, 55, 0.08)";
  ctx.fillRect(0, 0, w, h);

  if (shareState.mode === "extracto") {
    const pad = story ? 90 : 72;
    const art = story ? 420 : 280;
    ctx.drawImage(image, pad, pad, art, art);
    drawGoldFrame(ctx, pad, pad, art, art);
    ctx.fillStyle = "#d4af37";
    ctx.font = "500 28px Cinzel, serif";
    ctx.fillText("JOSÉ CONCHA", pad + art + 36, pad + 48);
    ctx.fillStyle = "#c9c2b4";
    ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(work.album, pad + art + 36, pad + 92);
    ctx.fillStyle = "#f5f1e8";
    const excerptTop = story ? pad + art + 130 : pad + art + 88;
    const footerTop = h - pad - 96;
    let fontSize = story ? 52 : 42;
    let lineHeight = story ? 66 : 54;
    ctx.font = `italic 500 ${fontSize}px 'Playfair Display', serif`;
    let maxLines = Math.max(3, Math.floor((footerTop - excerptTop) / lineHeight));
    let layout = layoutFeaturedLines(ctx, w - pad * 2, maxLines);
    if (layout.lines.filter(Boolean).length <= 3) {
      fontSize = story ? 78 : 52;
      lineHeight = story ? 94 : 66;
      ctx.font = `italic 500 ${fontSize}px 'Playfair Display', serif`;
      maxLines = Math.max(3, Math.floor((footerTop - excerptTop) / lineHeight));
      layout = layoutFeaturedLines(ctx, w - pad * 2, maxLines);
      while (layout.lines.length > 3 && fontSize > (story ? 58 : 44)) {
        fontSize -= 2;
        lineHeight = fontSize + (story ? 16 : 12);
        ctx.font = `italic 500 ${fontSize}px 'Playfair Display', serif`;
        maxLines = Math.max(3, Math.floor((footerTop - excerptTop) / lineHeight));
        layout = layoutFeaturedLines(ctx, w - pad * 2, maxLines);
      }
    }
    const blockHeight = layout.lines.length * lineHeight;
    const textTop =
      layout.lines.filter(Boolean).length <= 3
        ? excerptTop + Math.max(0, (footerTop - excerptTop - blockHeight) / 2)
        : excerptTop;
    layout.lines.forEach((line, index) => {
      ctx.fillStyle = layout.phraseFrom >= 0 && index >= layout.phraseFrom ? "#e5c76b" : "#f5f1e8";
      ctx.fillText(line, pad, textTop + index * lineHeight);
    });
    ctx.fillStyle = "#e5c76b";
    ctx.font = "500 30px Cinzel, serif";
    ctx.fillText(work.title, pad, h - pad - 58);
    ctx.fillStyle = "#8f887c";
    ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("joseconcha.cl", pad, h - pad - 18);
    return;
  }

  if (shareState.mode === "polera") {
    const ivory = shareState.garment === "marfil";
    ctx.fillStyle = "#070709";
    ctx.fillRect(0, 0, w, h);
    await drawPoleraMockup(ctx, w, h, image, work, ivory);
    return;
  }

  if (shareState.mode === "vaso") {
    const ivory = shareState.garment === "marfil";
    ctx.fillStyle = ivory ? "#f3efe6" : "#0c0c0e";
    {
      const mug = ivory ? "#f7f2e8" : "#16161a";
      ctx.strokeStyle = ivory ? "#cbb98a" : "#d4af37";
      ctx.lineWidth = 28;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(1136, 910, 112, -1.2, 1.2);
      ctx.stroke();
      ctx.fillStyle = mug;
      ctx.fillRect(430, 420, 740, 980);
      ctx.beginPath();
      ctx.ellipse(800, 420, 370, 70, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(800, 1400, 370, 70, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const art = shareState.mode === "vaso" ? 300 : 320;
    const artX = (w - art) / 2;
    const artY = shareState.mode === "polera" ? 540 : 560;
    ctx.drawImage(image, artX, artY, art, art);
    drawGoldFrame(ctx, artX, artY, art, art);
    ctx.textAlign = "center";
    const merchTop = artY + art + 52;
    const merchNameY = shareState.mode === "vaso" ? 1348 : 1508;
    let merchSize = 36;
    let merchLine = 42;
    ctx.font = `italic 500 ${merchSize}px 'Playfair Display', serif`;
    let merchMax = Math.max(4, Math.floor((merchNameY - 40 - merchTop) / merchLine));
    const merchWidth = shareState.mode === "vaso" ? 560 : 600;
    let merchLayout = layoutFeaturedLines(ctx, merchWidth, merchMax);
    while (merchLayout.lines.some((line) => line.endsWith("…")) && merchSize > 26) {
      merchSize -= 2;
      merchLine = merchSize + 8;
      ctx.font = `italic 500 ${merchSize}px 'Playfair Display', serif`;
      merchMax = Math.max(4, Math.floor((merchNameY - 40 - merchTop) / merchLine));
      merchLayout = layoutFeaturedLines(ctx, merchWidth, merchMax);
    }
    if (merchLayout.lines.filter(Boolean).length <= 2) {
      merchSize = 48;
      merchLine = 58;
      ctx.font = `italic 500 ${merchSize}px 'Playfair Display', serif`;
      merchLayout = layoutFeaturedLines(ctx, merchWidth, merchMax);
    }
    merchLayout.lines.forEach((line, index) => {
      const phraseLine = merchLayout.phraseFrom >= 0 && index >= merchLayout.phraseFrom;
      ctx.fillStyle = phraseLine ? "#d4af37" : ivory ? "#1a1612" : "#f5f1e8";
      ctx.fillText(line, w / 2, merchTop + index * merchLine);
    });
    ctx.fillStyle = "#d4af37";
    ctx.font = "500 28px Cinzel, serif";
    ctx.fillText("JOSÉ CONCHA", w / 2, merchNameY);
    ctx.textAlign = "left";
    return;
  }

  ctx.fillStyle = "#f5f1e8";
  ctx.fillRect(120, 120, w - 240, h - 240);
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 10;
  ctx.strokeRect(150, 150, w - 300, h - 300);
  const art = 820;
  ctx.drawImage(image, (w - art) / 2, 220, art, art);
  ctx.font = "italic 500 40px 'Playfair Display', serif";
  ctx.textAlign = "center";
  const frameLayout = layoutFeaturedLines(ctx, 1100, 8);
  frameLayout.lines.forEach((line, index) => {
    const phraseLine = frameLayout.phraseFrom >= 0 && index >= frameLayout.phraseFrom;
    ctx.fillStyle = phraseLine ? "#8a6a22" : "#1a1612";
    ctx.fillText(line, w / 2, 1104 + index * 48);
  });
  if (shareState.dedication.trim()) {
    ctx.fillStyle = "#5c4a28";
    ctx.font = "italic 500 32px 'Playfair Display', serif";
    ctx.fillText(shareState.dedication.trim(), w / 2, 1540);
  }
  ctx.fillStyle = "#8a6a22";
  ctx.font = "500 30px Cinzel, serif";
  ctx.fillText(`${work.title}  ·  JOSÉ CONCHA`, w / 2, 1680);
  ctx.textAlign = "left";
}

function syncShareChrome() {
  const social = shareState.mode === "extracto";
  document.getElementById("share-format-social").hidden = !social;
  document.getElementById("share-actions-social").hidden = !social;
  document.getElementById("share-atelier").hidden = social;
  document.getElementById("share-actions-atelier").hidden = social;
  document.getElementById("share-photo-source-wrap").hidden = shareState.mode !== "cuadro";
  document.getElementById("share-photo-upload-wrap").hidden = !(shareState.mode === "cuadro" && shareState.photoSource === "upload");
  document.getElementById("share-dedication-wrap").hidden = shareState.mode !== "cuadro";
  const polera = shareState.mode === "polera";
  document.getElementById("share-size-wrap").hidden = !polera;
  document.getElementById("share-placement-wrap").hidden = !polera;
  document.getElementById("share-seal-wrap").hidden = !polera;
  document.getElementById("share-qr-wrap").hidden = !polera;
  const sizeSelect = document.getElementById("share-size");
  if (sizeSelect) sizeSelect.value = shareState.size;
  const placementSelect = document.getElementById("share-placement");
  if (placementSelect) placementSelect.value = shareState.placement;
  const sealInput = document.getElementById("share-seal");
  if (sealInput) sealInput.checked = shareState.seal;
  const qrInput = document.getElementById("share-song-qr");
  if (qrInput) qrInput.checked = shareState.songQr;
  document.querySelectorAll("[data-share-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-share-mode") === shareState.mode));
  });
  document.querySelectorAll("[data-share-format]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-share-format") === shareState.format));
  });
  syncShareTextMode();
  const order = document.getElementById("share-order");
  if (order && shareState.work) {
    const piece =
      shareState.mode === "polera" ? "polera" : shareState.mode === "vaso" ? "vaso o tazón" : "cuadro con poema y foto";
    const text = [
      "Hola José, quiero encargar una pieza con un poema de tu libro.",
      `Canción: ${shareState.work.title}`,
      `Álbum: ${shareState.work.album}`,
      `Pieza: ${piece}`,
      `Color: ${shareState.garment === "marfil" ? "marfil" : "negro obsidiana"}`,
      shareState.mode === "polera" ? `Talla: ${shareState.size}` : "",
      shareState.mode === "polera" ? `Ubicación del estampado: ${sharePlacements[shareState.placement]}` : "",
      shareState.mode === "polera"
        ? shareState.seal
          ? "Sello de autor: JC · JOSÉ CONCHA · Edición de autor"
          : "Sello de autor: no"
        : "",
      shareState.mode === "polera"
        ? shareState.songQr
          ? `QR escaneable de la canción: sí · ${shirtSongUrl(shareState.work)}`
          : "QR escaneable de la canción: no"
        : "",
      `Extracto / verso o frase: ${featuredText()}`,
      shareState.dedication ? `Dedicatoria: ${shareState.dedication}` : "",
      songUrl(shareState.work),
    ]
      .filter(Boolean)
      .join("\n");
    order.href = `https://wa.me/56988300774?text=${encodeURIComponent(text)}`;
  }
  const caption = encodeURIComponent(shareCaption());
  const whatsapp = document.getElementById("share-whatsapp");
  const twitter = document.getElementById("share-x");
  if (whatsapp) whatsapp.href = `https://wa.me/?text=${caption}`;
  if (twitter) twitter.href = `https://twitter.com/intent/tweet?text=${caption}`;
}

async function openShareStudio(workId) {
  const work = workById(workId);
  if (!work || !shareDialog) return;
  shareState.work = work;
  shareState.mode = "extracto";
  shareState.format = "square";
  const stanzas = lyricStanzas(work);
  const chosen = signatureIndex(stanzas);
  shareState.excerpt = stanzas[chosen];
  shareState.phrase = "";
  shareState.textMode = "verso";
  if (shareSongMeta) shareSongMeta.textContent = `${work.title} · ${work.album} · 2026`;
  if (shareStanza) {
    shareStanza.innerHTML = stanzas
      .map((stanza, index) => `<option value="${index}">Estrofa ${index + 1}: ${escapeHtml(stanza.split("\n")[0]).slice(0, 48)}</option>`)
      .join("");
    shareStanza.value = String(chosen);
  }
  if (shareExcerpt) shareExcerpt.value = shareState.excerpt;
  const phraseInput = document.getElementById("share-phrase");
  if (phraseInput) phraseInput.value = "";
  setShareStatus("");
  syncShareChrome();
  await renderShareCanvas();
  shareDialog.showModal();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-share-work]");
  if (!button) return;
  event.preventDefault();
  openShareStudio(button.getAttribute("data-share-work"));
});

document.querySelectorAll("[data-share-mode]").forEach((button) => {
  button.addEventListener("click", async () => {
    shareState.mode = button.getAttribute("data-share-mode") || "extracto";
    syncShareChrome();
    await renderShareCanvas();
  });
});

document.querySelectorAll("[data-share-format]").forEach((button) => {
  button.addEventListener("click", async () => {
    shareState.format = button.getAttribute("data-share-format") || "square";
    syncShareChrome();
    await renderShareCanvas();
  });
});

shareStanza?.addEventListener("change", async () => {
  if (!shareState.work) return;
  const stanzas = lyricStanzas(shareState.work);
  shareState.excerpt = stanzas[Number(shareStanza.value)] || stanzas[0];
  if (shareExcerpt) shareExcerpt.value = shareState.excerpt;
  syncShareChrome();
  await renderShareCanvas();
});

shareExcerpt?.addEventListener("input", async () => {
  shareState.excerpt = shareExcerpt.value;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-phrase")?.addEventListener("input", async (event) => {
  shareState.phrase = event.target.value;
  if (shareState.phrase.trim() && shareState.textMode === "verso") shareState.textMode = "frase";
  if (!shareState.phrase.trim() && shareState.textMode !== "verso") shareState.textMode = "verso";
  syncShareChrome();
  await renderShareCanvas();
});

document.querySelectorAll("[data-share-text]").forEach((button) => {
  button.addEventListener("click", async () => {
    shareState.textMode = button.getAttribute("data-share-text") || "verso";
    syncShareChrome();
    await renderShareCanvas();
  });
});

document.getElementById("share-garment-color")?.addEventListener("change", async (event) => {
  shareState.garment = event.target.value;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-size")?.addEventListener("change", async (event) => {
  shareState.size = event.target.value;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-placement")?.addEventListener("change", async (event) => {
  shareState.placement = event.target.value;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-seal")?.addEventListener("change", async (event) => {
  shareState.seal = event.target.checked;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-song-qr")?.addEventListener("change", async (event) => {
  shareState.songQr = event.target.checked;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-photo-source")?.addEventListener("change", async (event) => {
  shareState.photoSource = event.target.value;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-photo-upload")?.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (shareState.photoUrl) URL.revokeObjectURL(shareState.photoUrl);
  shareState.photoUrl = URL.createObjectURL(file);
  shareState.photoSource = "upload";
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-dedication")?.addEventListener("input", async (event) => {
  shareState.dedication = event.target.value;
  syncShareChrome();
  await renderShareCanvas();
});

document.getElementById("share-download")?.addEventListener("click", async () => {
  await renderShareCanvas();
  const link = document.createElement("a");
  const work = shareState.work;
  link.download = `jose-concha-${work?.id || "extracto"}-${shareState.format}.png`;
  link.href = shareCanvas.toDataURL("image/png");
  link.click();
  setShareStatus("Imagen PNG lista para compartir.");
});

document.getElementById("share-download-print")?.addEventListener("click", async () => {
  await renderShareCanvas();
  const link = document.createElement("a");
  link.download = `jose-concha-${shareState.work?.id || "poema"}-${shareState.mode}.png`;
  link.href = shareCanvas.toDataURL("image/png");
  link.click();
  setShareStatus("Lámina descargada. También puedes imprimirla desde tu galería o computador.");
});

document.getElementById("share-copy")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareCaption());
    setShareStatus("Texto y enlace copiados.");
  } catch {
    setShareStatus(shareCaption());
  }
});

document.getElementById("share-native")?.addEventListener("click", async () => {
  const text = shareCaption();
  try {
    if (navigator.share) {
      await renderShareCanvas();
      const blob = await new Promise((resolve) => shareCanvas.toBlob(resolve, "image/png"));
      const file = blob ? new File([blob], "jose-concha-extracto.png", { type: "image/png" }) : null;
      await navigator.share(file ? { title: shareState.work?.title, text, files: [file] } : { title: shareState.work?.title, text });
      setShareStatus("Extracto listo para compartir.");
      return;
    }
  } catch {
    // Fall through to WhatsApp if the native sheet is cancelled or unavailable.
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

async function startPoemario() {
  try {
    await buildQrCache();
  } catch (error) {
    setStatus("No se pudieron generar los códigos QR. Recarga la página e inténtalo de nuevo.");
    console.error(error);
  }
  if (readSharedBook()) {
    renderAll();
    requestAnimationFrame(() => {
      document.getElementById("poemario")?.scrollIntoView({ block: "start" });
    });
  } else {
    renderAll();
  }
}

startPoemario();
