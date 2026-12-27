const works = [
  {
    id: "bienaventurados",
    title: "Los Bienaventurados",
    kind: "Sencillo · 2026",
    theme: "Fe, justicia, amor y verdad. El Sermón del Monte llevado a canción.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/0Ggtqqt2r6Gs9Tg6niEpyO" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=6tuCtoZo9G4" },
    ],
  },
  {
    id: "yosoy",
    title: "Jesús el gran YoSoY",
    kind: "Sencillo · Artist Pick",
    theme: "Hip-hop con propósito. El mismo ayer, hoy y por los siglos.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/4d9u3wsEpjYFNdfwCRj8M9" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=BwpYK-2e7kE" },
    ],
  },
  {
    id: "puedo-creer",
    title: "Puedo Creer en Ti",
    kind: "Sencillo · Jazz & Blues · 2026",
    theme: "Poema de fe en clave de jazz y blues.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/watch?v=xS7cp7wJbXE" },
      { label: "Apple Music", href: "https://music.apple.com/cl/album/puedo-creer-en-ti-jazz-blues-single/1875728248" },
    ],
  },
  {
    id: "creer",
    title: "Creer en Ti",
    kind: "Álbum · poema",
    theme: "Poema de fe y camino, del piano al rock sinfónico.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/7nBQUiUFNu9KZ8nBQh0qFb" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=hZVA-OcRnzg" },
    ],
  },
  {
    id: "cumbre",
    title: "De la Cumbre del Calvario",
    kind: "Alabanza en vivo",
    theme: "El registro más visto del canal principal.",
    links: [{ label: "YouTube", href: "https://www.youtube.com/watch?v=9X9egZnFkJk" }],
  },
  {
    id: "bondad",
    title: "La Bondad de Dios",
    kind: "Alabanza en vivo",
    theme: "Alabanza con banda de bronces, publicada en el canal principal.",
    links: [{ label: "YouTube", href: "https://www.youtube.com/watch?v=DjBG-xS_fB4" }],
  },
  {
    id: "redimido",
    title: "Redimido Soy por Él",
    kind: "Alabanza en vivo",
    theme: "Alabanza en vivo publicada en el canal oficial.",
    links: [{ label: "YouTube", href: "https://www.youtube.com/watch?v=kmUv7eaDjrs" }],
  },
  {
    id: "gratitud",
    title: "Una Nueva Gratitud",
    kind: "Alabanza en vivo",
    theme: "Registro en el anexo Ríos de Chile, publicado en el canal oficial.",
    links: [{ label: "YouTube", href: "https://www.youtube.com/watch?v=GNZFfxdbxGw" }],
  },
  {
    id: "si-tu-me-tocas",
    title: "Si Tú Me Tocas",
    kind: "Alabanza en vivo · VEVO",
    theme: "Coro Imp. Lord Cochrane, 5 de abril de 2026.",
    links: [{ label: "YouTube", href: "https://www.youtube.com/watch?v=m9zEoeaHQW8" }],
  },
  {
    id: "enfermo",
    title: "Enfermo De Amor",
    kind: "Álbum · poema",
    theme: "Poema de amor llevado a distintas orillas sonoras.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/1LQujixYndxj3mgiapg4Sj" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=crGKIEiYMtU" },
    ],
  },
  {
    id: "josefa",
    title: "Josefa Isabel",
    kind: "Álbum · poema",
    theme: "Hay amores que no se explican, se sienten.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/0MfKZJVFIK9W7mtX93095W" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=5XPxlph5Be8" },
    ],
  },
  {
    id: "locura-amor",
    title: "Locura de Amor",
    kind: "Poema musicalizado",
    theme: "Poema de jazz, soul, blues y rock.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/6tAx90CyAJNJvpFRiVYtck" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=f0NzU52Hj0w" },
    ],
  },
  {
    id: "si-supieras",
    title: "Si Supieras",
    kind: "EP · poema",
    theme: "Un poema también se puede tocar.",
    links: [
      { label: "Apple Music", href: "https://music.apple.com/cl/album/si-supieras-ep/1876864432" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=fXPyGRvcvsI" },
    ],
  },
  {
    id: "alma-piel",
    title: "El Alma se Hace Piel",
    kind: "Sencillo · poema",
    theme: "Sencillo de 2026, disponible en plataformas digitales.",
    links: [
      { label: "Apple Music", href: "https://music.apple.com/cl/album/el-alma-se-hace-piel-single/1876529053" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=BD3nuOHxG1I" },
    ],
  },
];

const canvasLabel =
  "Lienzo editable. Este texto no es la letra oficial publicada. José o quien regala el libro puede pegar o escribir aquí el poema o la letra completa.";

function defaultCanvas(work) {
  return `${work.theme}\n\n${canvasLabel}`;
}

const state = {
  selected: new Set(["bienaventurados", "yosoy", "cumbre"]),
  texts: Object.fromEntries(works.map((work) => [work.id, defaultCanvas(work)])),
  title: "",
  recipient: "",
  sender: "",
  occasion: "Libre",
  tone: "Poético",
  dedication: "",
  giftView: false,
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

function renderCatalog() {
  if (!catalog) return;
  catalog.innerHTML = works
    .map((work) => {
      const checked = state.selected.has(work.id) ? "checked" : "";
      const links = work.links
        .map(
          (link) =>
            `<a href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label}</a>`
        )
        .join("");
      return `
        <article class="poem-entry">
          <div>
            <p class="meta">${work.kind}</p>
            <h3>${work.title}</h3>
            <p>${work.theme}</p>
            <div class="disco-links">${links}</div>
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
          <span>${work.title}</span>
          <textarea data-text="${work.id}" rows="6">${escapeHtml(state.texts[work.id] || defaultCanvas(work))}</textarea>
        </label>
      `
    )
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function bookMarkup(forPrint) {
  const chosen = selectedWorks();
  const pages = chosen
    .map((work) => {
      const links = work.links
        .map((link) => `${link.label}: ${link.href}`)
        .join(" · ");
      return `
        <article class="book-page">
          <p class="meta">${work.kind}</p>
          <h3>${work.title}</h3>
          <p class="book-verse">${escapeHtml(state.texts[work.id] || defaultCanvas(work)).replaceAll("\n", "<br />")}</p>
          <p class="book-links">${links}</p>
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
    ${forPrint ? "" : ""}
  `;
}

function renderBook() {
  const markup = bookMarkup(false);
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
    if (text && text !== defaultCanvas(work)) params.set(`t_${work.id}`, text);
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

document.getElementById("print-book")?.addEventListener("click", () => {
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

if (readSharedBook()) {
  renderAll();
  requestAnimationFrame(() => {
    document.getElementById("poemario")?.scrollIntoView({ block: "start" });
  });
} else {
  renderAll();
}
