import {
  ADMIN_PIN,
  CHALLENGES,
  DEMO_SLUG,
  challengeById,
  weddingUrl,
} from "./constants.js";
import {
  compressImage,
  escapeHtml,
  readFileAsDataUrl,
  setStatus,
} from "./dom.js";
import { mountPage } from "./page.js";
import { renderQrSvg } from "./qr.js";
import {
  addComment,
  addPost,
  addRsvp,
  downloadText,
  ensureDemoWedding,
  exportWeddingCsv,
  hasLiked,
  listComments,
  listPosts,
  listRsvps,
  rsvpTotals,
  setPostStatus,
  toggleLike,
  visitorId,
} from "./storage.js";
import { sceneDataUri } from "./visuals.js";

mountPage("demo");
ensureDemoWedding();

const slug = DEMO_SLUG;
const visitor = visitorId();
const feed = document.getElementById("feed");
const album = document.getElementById("album");
const counters = document.getElementById("rsvp-counters");

function attendanceLabel(value) {
  if (value === "iglesia-fiesta") return "Sí voy a iglesia y fiesta";
  if (value === "solo-iglesia") return "Solo iglesia";
  return "No puedo, veo en vivo";
}

function renderChallenges() {
  const root = document.getElementById("challenge-list");
  root.innerHTML = CHALLENGES.map(
    (item) => `<div class="mbv-challenge"><b>${item.order}</b><span>${escapeHtml(item.title)}</span></div>`
  ).join("");
  const select = document.getElementById("upload-challenge");
  select.innerHTML = CHALLENGES.map(
    (item) => `<option value="${item.id}">${item.order}. ${escapeHtml(item.title)}</option>`
  ).join("");
}

function renderCounters() {
  const totals = rsvpTotals(slug);
  counters.innerHTML = `
    <div class="mbv-counter"><b>${totals.respuestas}</b>Respuestas</div>
    <div class="mbv-counter"><b>${totals.iglesiaFiesta}</b>Iglesia y fiesta</div>
    <div class="mbv-counter"><b>${totals.soloIglesia}</b>Solo iglesia</div>
    <div class="mbv-counter"><b>${totals.enVivo}</b>Ven en vivo</div>
  `;
}

function mediaTag(post) {
  const src = post.src || sceneDataUri(post.challengeId);
  if (post.mediaType === "video") {
    return `<video class="mbv-post-media" src="${src}" controls playsinline></video>`;
  }
  return `<img class="mbv-post-media" src="${src}" alt="${escapeHtml(post.caption || post.guest)}" />`;
}

function renderFeed() {
  const posts = listPosts(slug);
  feed.innerHTML = posts
    .map((post) => {
      const challenge = challengeById(post.challengeId);
      const liked = hasLiked(slug, post.id, visitor);
      const comments = listComments(slug, post.id)
        .map(
          (comment) =>
            `<div class="mbv-comment"><strong>${escapeHtml(comment.guest)}</strong> ${escapeHtml(comment.text)}</div>`
        )
        .join("");
      return `
        <article class="mbv-post" data-post="${post.id}">
          ${mediaTag(post)}
          <div class="mbv-post-body">
            <span class="mbv-chip">${challenge.order}. ${escapeHtml(challenge.title)}</span>
            <p><strong>${escapeHtml(post.guest)}</strong></p>
            <p>${escapeHtml(post.caption)}</p>
            <div class="mbv-post-actions">
              <button type="button" data-like="${post.id}" aria-pressed="${liked}">♥ ${post.likes}</button>
              <button type="button" data-toggle-comments="${post.id}">Comentarios</button>
            </div>
            <div class="mbv-comments" data-comments="${post.id}">
              ${comments}
              <form class="mbv-form" data-comment-form="${post.id}">
                <input name="guest" placeholder="Tu nombre" required />
                <input name="text" placeholder="Escribe un comentario" required />
                <button class="mbv-btn mbv-btn-gold" type="submit">Publicar comentario</button>
              </form>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAlbum() {
  const posts = listPosts(slug);
  album.innerHTML = CHALLENGES.map((challenge) => {
    const items = posts.filter((post) => post.challengeId === challenge.id);
    const tiles = items
      .map((post) =>
        post.mediaType === "video"
          ? `<video src="${post.src}" muted playsinline></video>`
          : `<img src="${post.src || sceneDataUri(post.challengeId)}" alt="${escapeHtml(post.caption || challenge.title)}" />`
      )
      .join("");
    return `
      <section>
        <h3>${challenge.order}. ${escapeHtml(challenge.title)}</h3>
        <div class="mbv-album-grid">${tiles || "<p class='mbv-muted'>Aún no hay fotos en este desafío.</p>"}</div>
      </section>
    `;
  }).join("");
}

function renderAdmin() {
  const totals = rsvpTotals(slug);
  document.getElementById("admin-totals").innerHTML = `
    <div class="mbv-counters">
      <div class="mbv-counter"><b>${totals.personas}</b>Personas que asisten</div>
      <div class="mbv-counter"><b>${totals.respuestas}</b>Confirmaciones</div>
    </div>
  `;
  document.getElementById("admin-rsvp-table").innerHTML = listRsvps(slug)
    .map(
      (row) => `
        <article class="mbv-challenge">
          <b>${escapeHtml((row.nombre || "?").slice(0, 1).toUpperCase())}</b>
          <div>
            <strong>${escapeHtml(row.nombre)}</strong>
            <p class="mbv-muted">${escapeHtml(attendanceLabel(row.asistencia))} · ${row.acompanantes} acomp. · ${escapeHtml(row.menu)}</p>
            <p class="mbv-muted">Alergias: ${escapeHtml(row.alergias || "ninguna")}</p>
          </div>
        </article>
      `
    )
    .join("");
  document.getElementById("admin-posts").innerHTML = listPosts(slug, { includeHidden: true })
    .filter((post) => post.status !== "deleted")
    .map(
      (post) => `
        <div class="mbv-challenge" data-admin-post="${post.id}">
          <b>${challengeById(post.challengeId).order}</b>
          <div>
            <strong>${escapeHtml(post.guest)}</strong> · ${escapeHtml(post.status)}
            <div class="mbv-actions">
              <button class="mbv-btn" type="button" data-moderate="approved" data-id="${post.id}">Aprobar</button>
              <button class="mbv-btn" type="button" data-moderate="hidden" data-id="${post.id}">Ocultar</button>
              <button class="mbv-btn" type="button" data-moderate="deleted" data-id="${post.id}">Eliminar</button>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

function renderAll() {
  renderCounters();
  renderFeed();
  renderAlbum();
  if (!document.getElementById("admin-panel").hidden) renderAdmin();
}

document.getElementById("rsvp-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  addRsvp(slug, {
    nombre: data.get("nombre"),
    asistencia: data.get("asistencia"),
    acompanantes: data.get("acompanantes"),
    menu: data.get("menu"),
    alergias: data.get("alergias"),
  });
  form.reset();
  const rsvpStatus = document.getElementById("rsvp-status");
  setStatus(rsvpStatus, "Asistencia confirmada. ¡Gracias!");
  renderAll();
  rsvpStatus?.scrollIntoView({ behavior: "smooth", block: "center" });
});

feed?.addEventListener("click", (event) => {
  const likeBtn = event.target.closest("[data-like]");
  if (likeBtn) {
    toggleLike(slug, likeBtn.getAttribute("data-like"), visitor);
    renderFeed();
  }
});

feed?.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-comment-form]");
  if (!form) return;
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  addComment(slug, form.getAttribute("data-comment-form"), {
    guest: data.get("guest"),
    text: data.get("text"),
  });
  renderFeed();
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.getAttribute("data-view");
    document.querySelectorAll("[data-view]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    ["muro", "album", "video", "vivo", "admin"].forEach((name) => {
      document.getElementById(`view-${name}`).hidden = name !== view;
    });
    if (view === "admin" && !document.getElementById("admin-panel").hidden) renderAdmin();
  });
});

const modal = document.getElementById("upload-modal");
document.getElementById("open-upload")?.addEventListener("click", () => {
  modal.hidden = false;
});
document.getElementById("close-upload")?.addEventListener("click", () => {
  modal.hidden = true;
});

document.getElementById("upload-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const file = data.get("file");
  const status = document.getElementById("upload-status");
  try {
    let mediaType = "image";
    let src = "";
    if (file.type.startsWith("video/")) {
      if (file.size > 1_800_000) {
        setStatus(status, "Para esta demo, usa un video de menos de 2 MB.");
        return;
      }
      mediaType = "video";
      src = await readFileAsDataUrl(file);
    } else {
      src = await compressImage(file);
    }
    addPost(slug, {
      guest: data.get("guest"),
      caption: data.get("caption"),
      challengeId: data.get("challengeId"),
      mediaType,
      src,
    });
    form.reset();
    modal.hidden = true;
    renderAll();
    document.getElementById("muro").scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    setStatus(status, error.message || "No se pudo subir el archivo.");
  }
});

document.getElementById("admin-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const pin = String(new FormData(event.currentTarget).get("pin") || "");
  if (pin !== ADMIN_PIN) {
    setStatus(document.getElementById("admin-status"), "PIN incorrecto. En esta demo usa 2027.");
    return;
  }
  document.getElementById("admin-lock").hidden = true;
  document.getElementById("admin-panel").hidden = false;
  renderAdmin();
});

document.getElementById("admin-posts")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-moderate]");
  if (!button) return;
  setPostStatus(slug, button.getAttribute("data-id"), button.getAttribute("data-moderate"));
  renderAll();
});

document.getElementById("export-csv")?.addEventListener("click", () => {
  downloadText("maria-y-jose-rsvp.csv", exportWeddingCsv(slug));
});

document.getElementById("download-all")?.addEventListener("click", () => {
  const summary = [
    "Mi Boda Viva · María y José",
    "Estado: Gratis 30 días en alta calidad",
    "Incluye: álbum PDF + video resumen + ZIP de originales",
    "",
    exportWeddingCsv(slug),
  ].join("\n");
  downloadText("maria-y-jose-resumen.txt", summary, "text/plain;charset=utf-8");
  downloadText("maria-y-jose-todo.csv", exportWeddingCsv(slug));
  setStatus(document.getElementById("download-status"), "Descarga lista. Gratis 30 días en alta calidad.");
});

document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.getAttribute("data-plan");
    const price = plan === "200" ? "$14.990/mes" : "$9.990/mes";
    setStatus(
      document.getElementById("download-status"),
      `Plan ${plan} GB seleccionado (${price}). El cobro se coordina por WhatsApp.`
    );
  });
});

const summaryFrames = CHALLENGES.map((challenge) => ({
  src: sceneDataUri(challenge.id),
  caption: `${challenge.order}. ${challenge.title}`,
}));
let summaryTimer = 0;
document.getElementById("play-summary")?.addEventListener("click", () => {
  let index = 0;
  const frame = document.getElementById("summary-frame");
  const caption = document.getElementById("summary-caption");
  clearInterval(summaryTimer);
  const show = () => {
    frame.src = summaryFrames[index].src;
    caption.textContent = summaryFrames[index].caption;
    index = (index + 1) % summaryFrames.length;
  };
  show();
  summaryTimer = setInterval(show, 1400);
});

document.getElementById("summary-frame").src = sceneDataUri("novios");

renderChallenges();
renderAll();
renderQrSvg(document.getElementById("demo-qr"), weddingUrl(slug));
