export function bindChrome() {
  const toggle = document.getElementById("mbv-nav-toggle");
  const menu = document.getElementById("mbv-menu");
  toggle?.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });
}

export function headerHtml(active) {
  const item = (href, label, key) =>
    `<a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `
    <a class="mbv-skip" href="#contenido">Saltar al contenido</a>
    <header class="mbv-header">
      <div class="mbv-wrap mbv-nav">
        <a class="mbv-brand" href="/mibodaviva">MI BODA VIVA</a>
        <button class="mbv-nav-toggle" type="button" id="mbv-nav-toggle" aria-expanded="false" aria-controls="mbv-menu">Menú</button>
        <nav class="mbv-menu" id="mbv-menu" aria-label="Mi Boda Viva">
          ${item("/mibodaviva", "Novios", "landing")}
          ${item("/mibodaviva/crear", "Crear boda", "crear")}
          ${item("/mibodaviva/maria-y-jose", "Demo", "demo")}
          ${item("/mibodaviva/tienda", "Tienda", "tienda")}
          ${item("/auspiciadores", "Auspiciadores", "auspiciadores")}
        </nav>
      </div>
    </header>
  `;
}

export function footerHtml() {
  return `
    <footer class="mbv-footer">
      <div class="mbv-wrap">
        <p class="mbv-brand">MI BODA VIVA</p>
        <p>El TikTok de tu boda · Que ninguna foto se pierda</p>
        <p><a href="/">José Concha</a> · <a href="/mibodaviva">Novios</a> · <a href="/auspiciadores">Auspiciadores</a> · <a href="https://wa.me/56988300774">WhatsApp</a></p>
      </div>
    </footer>
  `;
}
