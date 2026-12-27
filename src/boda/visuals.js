const PALETTES = {
  invitacion: ["#8b1e3f", "#d4af37", "#fff8f0"],
  iglesia: ["#5c1229", "#d4af37", "#f4e6c8"],
  novios: ["#8b1e3f", "#f0d78c", "#ffffff"],
  fiesta: ["#6e1832", "#d4af37", "#ffe9c7"],
  mesa: ["#7a1a38", "#e8c872", "#fff6ea"],
  baile: ["#8b1e3f", "#d4af37", "#2a1218"],
  dj: ["#4a1022", "#d4af37", "#f7efe4"],
};

function svgWrap(inner, palette) {
  const [a, b, c] = palette;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 1280" width="720" height="1280">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${a}"/>
          <stop offset="1" stop-color="${c}"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1280" fill="url(#g)"/>
      <circle cx="610" cy="140" r="90" fill="${b}" opacity="0.28"/>
      <circle cx="90" cy="1120" r="140" fill="${b}" opacity="0.18"/>
      ${inner}
    </svg>
  `)}`;
}

const SCENES = {
  invitacion: (p) => `
    <rect x="150" y="280" width="420" height="620" rx="18" fill="#fff" opacity="0.94"/>
    <rect x="178" y="312" width="364" height="556" rx="8" fill="none" stroke="${p[1]}" stroke-width="4"/>
    <text x="360" y="430" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="${p[0]}">María &amp; José</text>
    <text x="360" y="490" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="${p[0]}">14 · 03 · 2027</text>
    <rect x="270" y="560" width="180" height="180" fill="${p[0]}"/>
    <rect x="292" y="582" width="136" height="136" fill="#fff"/>
    <text x="360" y="800" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="${p[0]}">Concepción</text>
  `,
  iglesia: (p) => `
    <polygon points="360,220 560,420 160,420" fill="${p[1]}" opacity="0.9"/>
    <rect x="200" y="420" width="320" height="420" fill="#fff" opacity="0.92"/>
    <rect x="330" y="560" width="60" height="280" fill="${p[0]}"/>
    <circle cx="360" cy="500" r="36" fill="${p[1]}"/>
    <rect x="230" y="470" width="50" height="90" fill="${p[0]}" opacity="0.35"/>
    <rect x="440" y="470" width="50" height="90" fill="${p[0]}" opacity="0.35"/>
  `,
  novios: (p) => `
    <circle cx="290" cy="520" r="70" fill="#fff" opacity="0.95"/>
    <circle cx="430" cy="520" r="70" fill="#fff" opacity="0.95"/>
    <path d="M220 760c20-120 80-160 140-160s120 40 140 160" fill="#fff" opacity="0.9"/>
    <path d="M360 470c40 10 70 50 70 90" fill="none" stroke="${p[1]}" stroke-width="8"/>
    <circle cx="360" cy="430" r="18" fill="${p[1]}"/>
  `,
  fiesta: (p) => `
    <rect x="90" y="360" width="540" height="520" rx="24" fill="#fff" opacity="0.16"/>
    <path d="M120 820 L360 420 L600 820 Z" fill="${p[1]}" opacity="0.85"/>
    <rect x="300" y="620" width="120" height="200" fill="${p[0]}"/>
    <circle cx="210" cy="300" r="16" fill="${p[1]}"/>
    <circle cx="510" cy="280" r="12" fill="#fff"/>
    <circle cx="360" cy="250" r="10" fill="${p[1]}"/>
  `,
  mesa: (p) => `
    <ellipse cx="360" cy="760" rx="250" ry="70" fill="#fff" opacity="0.9"/>
    <rect x="150" y="620" width="420" height="140" rx="20" fill="#fff" opacity="0.92"/>
    <circle cx="250" cy="680" r="28" fill="${p[1]}"/>
    <circle cx="360" cy="670" r="28" fill="${p[0]}"/>
    <circle cx="470" cy="680" r="28" fill="${p[1]}"/>
    <rect x="200" y="820" width="18" height="120" fill="${p[0]}"/>
    <rect x="500" y="820" width="18" height="120" fill="${p[0]}"/>
  `,
  baile: (p) => `
    <circle cx="360" cy="640" r="210" fill="none" stroke="${p[1]}" stroke-width="10" opacity="0.8"/>
    <circle cx="300" cy="560" r="54" fill="#fff"/>
    <circle cx="430" cy="560" r="54" fill="#fff"/>
    <path d="M250 820c30-140 90-180 110-180s80 40 110 180" fill="#fff" opacity="0.88"/>
    <path d="M180 300h360" stroke="${p[1]}" stroke-width="6"/>
  `,
  dj: (p) => `
    <rect x="140" y="620" width="440" height="180" rx="16" fill="#111" opacity="0.75"/>
    <circle cx="250" cy="710" r="58" fill="${p[1]}"/>
    <circle cx="470" cy="710" r="58" fill="${p[1]}"/>
    <circle cx="250" cy="710" r="18" fill="${p[0]}"/>
    <circle cx="470" cy="710" r="18" fill="${p[0]}"/>
    <rect x="330" y="680" width="60" height="60" rx="8" fill="#fff"/>
    <circle cx="360" cy="430" r="70" fill="#fff" opacity="0.92"/>
  `,
};

export function sceneDataUri(challengeId) {
  const palette = PALETTES[challengeId] || PALETTES.invitacion;
  const draw = SCENES[challengeId] || SCENES.invitacion;
  return svgWrap(draw(palette), palette);
}

export function posterDataUri(title, subtitle) {
  return svgWrap(
    `
    <text x="360" y="560" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#fff">${escapeXml(title)}</text>
    <text x="360" y="620" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#d4af37">${escapeXml(subtitle)}</text>
  `,
    PALETTES.novios
  );
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
