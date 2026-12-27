/**
 * Persistence layer for Mi Boda Viva.
 * Today: localStorage. Later this module can swap to Cloudflare D1 + R2 or Supabase
 * without rewriting the page UI.
 */

import { CHALLENGES, DEMO_CODE, DEMO_SLUG, DEMO_WEDDING } from "./constants.js";
import { demoSeedComments, demoSeedPosts, demoSeedRsvps } from "./demo-data.js";

const KEY = "mbv.store.v1";

function emptyState() {
  return {
    weddings: {},
    rsvps: {},
    posts: {},
    likes: {},
    comments: {},
    cart: [],
    sponsorLeads: [],
  };
}

function readRaw() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!parsed || typeof parsed !== "object") return emptyState();
    return { ...emptyState(), ...parsed };
  } catch {
    return emptyState();
  }
}

function writeRaw(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function slugifyNames(names, dateValue) {
  const year = String(dateValue || "").slice(0, 4) || String(new Date().getFullYear());
  const base = String(names || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-y-/g, "-y-");
  return `${base || "boda"}-${year}`.replace(/-+/g, "-");
}

export function weddingCode(names, dateValue) {
  const year = String(dateValue || "").slice(0, 4) || String(new Date().getFullYear());
  const parts = String(names || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9\sY]/g, " ")
    .split(/\s+/)
    .filter((part) => part && part !== "Y" && part !== "E");
  const left = parts[0] || "NOVIA";
  const right = parts[1] || parts[0] || "NOVIO";
  return `${left}-${right}-${year}`;
}

export function ensureDemoWedding() {
  const state = readRaw();
  if (!state.weddings[DEMO_SLUG]) {
    state.weddings[DEMO_SLUG] = { ...DEMO_WEDDING };
  }
  if (!Array.isArray(state.rsvps[DEMO_SLUG]) || state.rsvps[DEMO_SLUG].length === 0) {
    state.rsvps[DEMO_SLUG] = demoSeedRsvps();
  }
  if (!Array.isArray(state.posts[DEMO_SLUG]) || state.posts[DEMO_SLUG].length === 0) {
    state.posts[DEMO_SLUG] = demoSeedPosts();
  }
  const seededComments = demoSeedComments();
  Object.entries(seededComments).forEach(([key, rows]) => {
    if (!Array.isArray(state.comments[key]) || state.comments[key].length === 0) {
      state.comments[key] = rows;
    }
  });
  writeRaw(state);
  return state.weddings[DEMO_SLUG];
}

export function listWeddings() {
  return Object.values(readRaw().weddings);
}

export function getWedding(slug) {
  if (slug === DEMO_SLUG) ensureDemoWedding();
  return readRaw().weddings[slug] || null;
}

export function saveWedding(input) {
  const state = readRaw();
  let slug = slugifyNames(input.names, input.date);
  if (slug === DEMO_SLUG) slug = `${slug}-nueva`;
  let unique = slug;
  let n = 2;
  while (state.weddings[unique] && state.weddings[unique].whatsapp !== input.whatsapp) {
    unique = `${slug}-${n}`;
    n += 1;
  }
  const wedding = {
    slug: unique,
    code: weddingCode(input.names, input.date),
    names: String(input.names || "").trim(),
    date: input.date,
    dateLabel: input.dateLabel || input.date,
    church: String(input.church || "").trim(),
    venue: String(input.venue || "").trim(),
    city: String(input.city || "").trim(),
    whatsapp: String(input.whatsapp || "").trim(),
    createdAt: new Date().toISOString(),
    demo: false,
  };
  state.weddings[unique] = wedding;
  if (!state.rsvps[unique]) state.rsvps[unique] = [];
  if (!state.posts[unique]) state.posts[unique] = [];
  writeRaw(state);
  return wedding;
}

export function listRsvps(slug) {
  if (slug === DEMO_SLUG) ensureDemoWedding();
  return [...(readRaw().rsvps[slug] || [])];
}

export function addRsvp(slug, entry) {
  const state = readRaw();
  const record = {
    id: uid("rsvp"),
    nombre: String(entry.nombre || "").trim(),
    asistencia: entry.asistencia,
    acompanantes: Number(entry.acompanantes) || 0,
    menu: entry.menu,
    alergias: String(entry.alergias || "").trim(),
    createdAt: new Date().toISOString(),
  };
  state.rsvps[slug] = [...(state.rsvps[slug] || []), record];
  writeRaw(state);
  return record;
}

export function rsvpTotals(slug) {
  const rows = listRsvps(slug);
  const totals = {
    respuestas: rows.length,
    iglesiaFiesta: 0,
    soloIglesia: 0,
    enVivo: 0,
    personas: 0,
  };
  rows.forEach((row) => {
    const guests = 1 + (Number(row.acompanantes) || 0);
    if (row.asistencia === "iglesia-fiesta") {
      totals.iglesiaFiesta += 1;
      totals.personas += guests;
    } else if (row.asistencia === "solo-iglesia") {
      totals.soloIglesia += 1;
      totals.personas += guests;
    } else {
      totals.enVivo += 1;
    }
  });
  return totals;
}

export function listPosts(slug, { includeHidden = false } = {}) {
  if (slug === DEMO_SLUG) ensureDemoWedding();
  const posts = [...(readRaw().posts[slug] || [])];
  return includeHidden ? posts : posts.filter((post) => post.status !== "hidden" && post.status !== "deleted");
}

export function addPost(slug, entry) {
  const state = readRaw();
  const post = {
    id: uid("post"),
    guest: String(entry.guest || "").trim() || "Invitado",
    caption: String(entry.caption || "").trim(),
    challengeId: entry.challengeId || CHALLENGES[0].id,
    mediaType: entry.mediaType || "image",
    src: entry.src,
    likes: 0,
    status: "approved",
    createdAt: new Date().toISOString(),
    demoArt: Boolean(entry.demoArt),
  };
  state.posts[slug] = [post, ...(state.posts[slug] || [])];
  writeRaw(state);
  return post;
}

export function setPostStatus(slug, postId, status) {
  const state = readRaw();
  state.posts[slug] = (state.posts[slug] || []).map((post) =>
    post.id === postId ? { ...post, status } : post
  );
  writeRaw(state);
}

export function toggleLike(slug, postId, visitorId) {
  const state = readRaw();
  const key = `${slug}:${postId}`;
  const likedBy = new Set(state.likes[key] || []);
  const liked = likedBy.has(visitorId);
  if (liked) likedBy.delete(visitorId);
  else likedBy.add(visitorId);
  state.likes[key] = [...likedBy];
  state.posts[slug] = (state.posts[slug] || []).map((post) => {
    if (post.id !== postId) return post;
    const base = Number(post.likes) || 0;
    return { ...post, likes: Math.max(0, base + (liked ? -1 : 1)) };
  });
  writeRaw(state);
  const post = (state.posts[slug] || []).find((item) => item.id === postId);
  return { liked: !liked, likes: post?.likes ?? 0 };
}

export function hasLiked(slug, postId, visitorId) {
  const key = `${slug}:${postId}`;
  return (readRaw().likes[key] || []).includes(visitorId);
}

export function listComments(slug, postId) {
  const key = `${slug}:${postId}`;
  return [...(readRaw().comments[key] || [])];
}

export function addComment(slug, postId, entry) {
  const state = readRaw();
  const key = `${slug}:${postId}`;
  const comment = {
    id: uid("cmt"),
    guest: String(entry.guest || "").trim() || "Invitado",
    text: String(entry.text || "").trim(),
    createdAt: new Date().toISOString(),
  };
  state.comments[key] = [...(state.comments[key] || []), comment];
  writeRaw(state);
  return comment;
}

export function visitorId() {
  const existing = localStorage.getItem("mbv.visitor");
  if (existing) return existing;
  const id = uid("guest");
  localStorage.setItem("mbv.visitor", id);
  return id;
}

export function getCart() {
  return [...(readRaw().cart || [])];
}

export function setCart(cart) {
  const state = readRaw();
  state.cart = cart;
  writeRaw(state);
}

export function saveSponsorLead(lead) {
  const state = readRaw();
  const record = { id: uid("lead"), ...lead, createdAt: new Date().toISOString() };
  state.sponsorLeads = [...(state.sponsorLeads || []), record];
  writeRaw(state);
  return record;
}

export function exportWeddingCsv(slug) {
  const wedding = getWedding(slug);
  const rsvps = listRsvps(slug);
  const posts = listPosts(slug, { includeHidden: true });
  const lines = [
    ["tipo", "campo", "valor"].join(","),
    ["boda", "codigo", csv(wedding?.code || DEMO_CODE)].join(","),
    ["boda", "nombres", csv(wedding?.names || "")].join(","),
    ["boda", "fecha", csv(wedding?.dateLabel || wedding?.date || "")].join(","),
    "",
    ["rsvp", "nombre", "asistencia", "acompanantes", "menu", "alergias"].join(","),
    ...rsvps.map((row) =>
      ["rsvp", csv(row.nombre), csv(row.asistencia), row.acompanantes, csv(row.menu), csv(row.alergias)].join(",")
    ),
    "",
    ["post", "id", "invitado", "desafio", "estado", "likes", "caption"].join(","),
    ...posts.map((post) =>
      ["post", post.id, csv(post.guest), csv(post.challengeId), csv(post.status), post.likes, csv(post.caption)].join(",")
    ),
  ];
  return lines.join("\n");
}

function csv(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

export function downloadText(filename, text, mime = "text/csv;charset=utf-8") {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
