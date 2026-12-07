// Pinta el catálogo a partir de window.FIGURAS (figuras/figuras.js).
(() => {
  const CONTACT_EMAIL = "kurofil3d@gmail.com";
  const figuras = (window.FIGURAS || []).filter((f) => f && f.nombre && f.foto);
  const grid = document.getElementById("fig-grid");
  const filtros = document.getElementById("fig-filtros");
  const vacio = document.getElementById("fig-vacio");
  const dialog = document.getElementById("fig-dialog");

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (f) => `figuras/fotos/${encodeURIComponent(f.foto)}`;
  const mailto = (f) => {
    const asunto = encodeURIComponent(`Quiero la figura: ${f.nombre}`);
    const cuerpo = encodeURIComponent(`Hola, me interesa la figura "${f.nombre}".\n\nColor que me gustaría:\nUnidades:\n`);
    return `mailto:${CONTACT_EMAIL}?subject=${asunto}&body=${cuerpo}`;
  };

  if (!figuras.length) {
    vacio.hidden = false;
    filtros.hidden = true;
    return;
  }

  // Tarjetas
  grid.innerHTML = figuras.map((f, i) => `
    <li class="fig" data-cat="${esc(f.categoria)}">
      <button class="fig-photo" type="button" data-i="${i}" aria-label="Ver ${esc(f.nombre)} en grande">
        <img src="${src(f)}" alt="${esc(f.nombre)}" loading="lazy" />
      </button>
      <div class="fig-body">
        <h2 class="fig-name">${esc(f.nombre)}</h2>
        <p class="fig-meta">${[f.categoria, f.tamano].filter(Boolean).map(esc).join(", ")}</p>
        <p class="fig-price">${esc(f.precio || "Pide precio")}</p>
        <a class="fig-cta" href="${mailto(f)}">Pedir esta figura</a>
      </div>
    </li>`).join("");

  // Filtros por categoría
  const cats = [...new Set(figuras.map((f) => f.categoria).filter(Boolean))];
  if (cats.length < 2) {
    filtros.hidden = true;
  } else {
    filtros.innerHTML = ["Todas", ...cats].map((c, i) =>
      `<button type="button" class="fig-chip" aria-pressed="${i === 0}" data-cat="${i === 0 ? "" : esc(c)}">${esc(c)}</button>`).join("");
    filtros.addEventListener("click", (e) => {
      const b = e.target.closest(".fig-chip");
      if (!b) return;
      filtros.querySelectorAll(".fig-chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
      grid.querySelectorAll(".fig").forEach((li) => { li.hidden = b.dataset.cat && li.dataset.cat !== b.dataset.cat; });
    });
  }

  // Vista en grande
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".fig-photo");
    if (!b) return;
    const f = figuras[+b.dataset.i];
    dialog.querySelector(".dlg-img").src = src(f);
    dialog.querySelector(".dlg-img").alt = f.nombre;
    dialog.querySelector(".dlg-name").textContent = f.nombre;
    dialog.querySelector(".dlg-meta").textContent = [f.categoria, f.tamano].filter(Boolean).join(", ");
    dialog.querySelector(".dlg-text").textContent = f.texto || "";
    dialog.querySelector(".dlg-price").textContent = f.precio || "Pide precio";
    dialog.querySelector(".dlg-cta").href = mailto(f);
    const credito = dialog.querySelector(".dlg-credit");
    credito.innerHTML = f.autor
      ? `Diseño de ${f.enlace ? `<a href="${esc(f.enlace)}" target="_blank" rel="noopener">${esc(f.autor)}</a>` : esc(f.autor)}`
      : "";
    dialog.showModal();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest(".dlg-close")) dialog.close();
  });
})();
