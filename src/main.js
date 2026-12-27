import "./poemario.js";
import "./merch.js";
import "./album.js";

const videos = [
  {
    id: "9X9egZnFkJk",
    title: "De la cumbre del calvario",
    detail: "En vivo · canal principal",
    poster: "/live/cumbre-calvario.jpg",
  },
  {
    id: "DjBG-xS_fB4",
    title: "La bondad de Dios",
    detail: "En vivo · canal principal",
    poster: "/live/bondad-de-dios.jpg",
  },
  {
    id: "m9zEoeaHQW8",
    title: "Si tu me Tocas",
    detail: "En vivo · VEVO · Imp. Lord Cochrane",
    poster: "/live/si-tu-me-tocas.jpg",
  },
  {
    id: "i2vkyEekiUs",
    title: "Sabes Hermano",
    detail: "En vivo · VEVO · Imp. de Lirquén",
    poster: "/live/sabes-hermano.jpg",
  },
  {
    id: "A27EjIDxynU",
    title: "Ante tus ojos",
    detail: "VEVO · video oficial",
    poster: "/live/ante-tus-ojos.jpg",
  },
  {
    id: "1nC45h8egYg",
    title: "Está aquí",
    detail: "En vivo · VEVO · Imp. Lord Cochrane",
    poster: "/live/esta-aqui.jpg",
  },
];

const navToggle = document.getElementById("nav-toggle");
const menu = document.getElementById("menu-principal");
const copyStatus = document.getElementById("copy-status");
const playlist = document.getElementById("playlist");
const videoFrame = document.getElementById("video-frame");
const nowPlaying = document.getElementById("now-playing");
const printButton = document.getElementById("print-dossier");
const printDossierCard = document.getElementById("print-dossier-card");
const copyDossierLink = document.getElementById("copy-dossier-link");
const dossierCopyStatus = document.getElementById("dossier-copy-status");
const bookingForm = document.getElementById("booking-form");
let kindFilter = "todos";
let genreFilter = "todos";

let currentVideo = videos[0];

function closeMenu() {
  menu?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

navToggle?.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.getAttribute("data-copy"));
    const text = target?.textContent?.replace(/\s+/g, " ").trim() ?? "";
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Biografía copiada. Ya puedes pegarla en tu nota o programa.";
    } catch {
      copyStatus.textContent = "No se pudo copiar automáticamente. Selecciona el texto y cópialo a mano.";
    }
  });
});

function applyDiscoFilters() {
  document.querySelectorAll("#disco-grid .disco-card").forEach((card) => {
    const kindOk = kindFilter === "todos" || card.getAttribute("data-kind") === kindFilter;
    const genres = (card.getAttribute("data-genre") || "").split(/\s+/).filter(Boolean);
    const genreOk = genreFilter === "todos" || genres.includes(genreFilter);
    card.hidden = !(kindOk && genreOk);
  });
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    kindFilter = button.getAttribute("data-filter") || "todos";
    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    applyDiscoFilters();
  });
});

document.querySelectorAll("[data-genre-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    genreFilter = button.getAttribute("data-genre-filter") || "todos";
    document.querySelectorAll("[data-genre-filter]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    applyDiscoFilters();
  });
});

const facetTargets = {
  poeta: "poeta",
  catalogo: "discografia",
  espiritual: "espiritual",
  bodas: "eventos",
};

function markFacet(name) {
  document.querySelectorAll("[data-facet]").forEach((tab) => {
    const active = tab.getAttribute("data-facet") === name;
    tab.setAttribute("aria-selected", String(active));
  });
}

document.querySelectorAll("[data-facet]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const name = tab.getAttribute("data-facet");
    const targetId = facetTargets[name];
    const target = targetId ? document.getElementById(targetId) : null;
    markFacet(name);
    if (targetId) history.replaceState(null, "", `#${targetId}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

function renderPlaylist() {
  playlist.innerHTML = "";
  videos.forEach((video) => {
    const item = document.createElement("button");
    item.type = "button";
    item.setAttribute("role", "listitem");
    item.setAttribute("aria-current", String(video.id === currentVideo.id));
    item.innerHTML = `
      <img src="${video.poster}" alt="" />
      <span>
        <strong>${video.title}</strong>
        <span>${video.detail}</span>
      </span>
    `;
    item.addEventListener("click", () => {
      currentVideo = video;
      showPoster();
      renderPlaylist();
    });
    playlist.appendChild(item);
  });
}

function showPoster() {
  videoFrame.innerHTML = `
    <button class="video-poster" type="button" id="video-play" aria-label="Reproducir ${currentVideo.title}">
      <img id="video-poster-img" src="${currentVideo.poster}" alt="" />
      <span class="play-badge" aria-hidden="true">▶</span>
    </button>
  `;
  nowPlaying.textContent = `${currentVideo.title} · ${currentVideo.detail}`;
  const external = document.getElementById("video-external");
  if (external) external.href = `https://www.youtube.com/watch?v=${currentVideo.id}`;
  document.getElementById("video-play")?.addEventListener("click", playCurrent);
}

function playCurrent() {
  const iframe = document.createElement("iframe");
  const origin = encodeURIComponent(window.location.origin);
  iframe.src = `https://www.youtube.com/embed/${currentVideo.id}?autoplay=1&rel=0&origin=${origin}`;
  iframe.title = `${currentVideo.title} — José Concha`;
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "origin";
  videoFrame.innerHTML = "";
  videoFrame.appendChild(iframe);
}

document.getElementById("video-play")?.addEventListener("click", playCurrent);
renderPlaylist();

function printDossier() {
  document.body.dataset.print = "dossier";
  window.print();
}

printButton?.addEventListener("click", printDossier);
printDossierCard?.addEventListener("click", printDossier);

copyDossierLink?.addEventListener("click", async () => {
  const url = "https://www.joseconcha.cl/#dossier";
  try {
    await navigator.clipboard.writeText(url);
    if (dossierCopyStatus) {
      dossierCopyStatus.textContent = "Enlace copiado. Ya puedes pegarlo en una postulación o festival.";
    }
  } catch {
    if (dossierCopyStatus) {
      dossierCopyStatus.textContent = "Copia este enlace: https://www.joseconcha.cl/#dossier";
    }
  }
});

window.addEventListener("afterprint", () => {
  if (document.body.dataset.print === "dossier") delete document.body.dataset.print;
});

function bookingText(form) {
  const data = new FormData(form);
  const nombre = String(data.get("nombre") || "").trim();
  const tipo = String(data.get("tipo") || "").trim();
  const formato = String(data.get("formato") || "").trim();
  const mensaje = String(data.get("mensaje") || "").trim();
  return [
    "Hola José, te escribo desde tu sitio oficial, dossier y contrataciones.",
    `Nombre o institución: ${nombre}`,
    `Tipo de fecha: ${tipo}`,
    `Formato de interés: ${formato}`,
    mensaje ? `Mensaje: ${mensaje}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const channel = event.submitter?.getAttribute("data-channel") || "whatsapp";
  const text = bookingText(bookingForm);
  if (channel === "email") {
    const subject = encodeURIComponent("Contratación / prensa — José Concha");
    window.location.href = `mailto:joseconcha228@gmail.com?subject=${subject}&body=${encodeURIComponent(text)}`;
    return;
  }
  window.open(`https://wa.me/56988300774?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = [...document.querySelectorAll(".reveal")];

function revealVisible() {
  const limit = window.innerHeight * 0.94;
  reveals.forEach((node) => {
    if (node.classList.contains("is-visible")) return;
    const rect = node.getBoundingClientRect();
    if (rect.top < limit && rect.bottom > 72) node.classList.add("is-visible");
  });
}

if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((node) => node.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -6% 0px" }
  );
  reveals.forEach((node) => observer.observe(node));
  revealVisible();
  window.addEventListener("scroll", revealVisible, { passive: true });
  window.addEventListener("hashchange", () => requestAnimationFrame(revealVisible));
}

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean)
  .sort((a, b) => a.offsetTop - b.offsetTop);

function markCurrent() {
  const y = window.scrollY + 120;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.offsetTop <= y) current = section;
  });
  sectionLinks.forEach((link) => {
    const active = current && link.getAttribute("href") === `#${current.id}`;
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", markCurrent, { passive: true });
markCurrent();

