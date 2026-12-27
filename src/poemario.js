import QRCode from "qrcode";
import catalogData from "./distrokid-catalog.json";

const LYRIC_PENDING = "Letra próximamente";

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

function defaultLyric(work) {
  return work.hasLyric ? work.lyric : LYRIC_PENDING;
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

function visibleCatalogWorks() {
  const query = normalize(state.query.trim());
  return works.filter((work) => {
    if (state.catalogView === "principal" && !principalIds.has(work.id)) return false;
    if (state.catalogView === "lyrics" && !work.hasLyric) return false;
    if (!query) return true;
    return normalize(`${work.title} ${work.album}`).includes(query);
  });
}

function qrMarkup(work) {
  const svg = qrCache.get(work.hyperfollow_url) || "";
  return `
    <figure class="poem-qr" data-qr-url="${escapeHtml(work.hyperfollow_url)}">
      ${svg}
      <figcaption>Escanea para escuchar</figcaption>
    </figure>
  `;
}

function listenLinks(work) {
  return `
    <div class="poem-listen-links">
      <a href="${escapeHtml(work.hyperfollow_url)}" target="_blank" rel="noopener noreferrer">Escuchar en todas las plataformas</a>
      <a class="poem-spotify" href="${escapeHtml(work.spotify_url)}" target="_blank" rel="noopener noreferrer">Spotify</a>
    </div>
  `;
}

function renderCatalog() {
  if (!catalog) return;
  const visible = visibleCatalogWorks();
  if (catalogCount) {
    const lyricCount = works.filter((work) => work.hasLyric).length;
    catalogCount.textContent =
      state.catalogView === "principal"
        ? `${visible.length} temas: 36 poemas principales y 2 con letra próximamente · ${lyricCount} versiones con letra en el catálogo completo`
        : `${visible.length} de ${state.catalogView === "lyrics" ? lyricCount : works.length} temas`;
  }
  if (!visible.length) {
    catalog.innerHTML = `<p class="section-lead">No hay poemas que coincidan con esa búsqueda.</p>`;
    return;
  }
  catalog.innerHTML = visible
    .map((work) => {
      const checked = state.selected.has(work.id) ? "checked" : "";
      const lyricBlock = work.hasLyric
        ? `<p class="poem-lyric">${lyricHtml(work.lyric)}</p>`
        : `<p class="poem-pending">${LYRIC_PENDING}</p>`;
      return `
        <article class="poem-entry" data-work-id="${work.id}">
          <div class="poem-copy">
            <p class="meta">${escapeHtml(work.album)}</p>
            <h3>${escapeHtml(work.title)}</h3>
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
  const pages = chosen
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
              <a href="${escapeHtml(work.hyperfollow_url)}">${escapeHtml(work.hyperfollow_url)}</a><br />
              Spotify: ${escapeHtml(work.spotify_url)}
            </p>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <article class="book-page book-cover">
      <p class="meta">Poemario para regalar</p>
      <h3>${escapeHtml(bookTitle())}</h3>
      <p>José Concha</p>
      <p class="gold-rule" aria-hidden="true"></p>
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
      ? `<p class="section-kicker">Libro dedicado</p><h2>${escapeHtml(bookTitle())}</h2>${markup}`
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
  const urls = [...new Set(works.map((work) => work.hyperfollow_url))];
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
