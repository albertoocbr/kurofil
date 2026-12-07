// Pinta el catálogo a partir de window.FIGURAS (figuras/figuras.js).
(() => {
  // Acepta "fotos" (lista) o "foto" (una sola).
  const figuras = (window.FIGURAS || [])
    .map((f) => f && ({ ...f, fotos: [].concat(f.fotos || f.foto || []).filter(Boolean) }))
    .filter((f) => f && f.nombre && f.fotos.length);
  const grid = document.getElementById("fig-grid");
  const filtros = document.getElementById("fig-filtros");
  const vacio = document.getElementById("fig-vacio");
  const dialog = document.getElementById("fig-dialog");

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (archivo) => `figuras/fotos/${encodeURIComponent(archivo)}`;

  if (!figuras.length) {
    vacio.hidden = false;
    filtros.hidden = true;
    return;
  }

  // Tarjetas
  grid.innerHTML = figuras.map((f, i) => `
    <li class="fig" data-cat="${esc(f.categoria)}">
      <button class="fig-photo" type="button" data-i="${i}" aria-label="Ver ${esc(f.nombre)} en grande">
        <img src="${src(f.fotos[0])}" alt="${esc(f.nombre)}" loading="lazy" />
        ${f.fotos.length > 1 ? `<span class="fig-count">${f.fotos.length} fotos</span>` : ""}
      </button>
      <div class="fig-body">
        <h2 class="fig-name">${esc(f.nombre)}</h2>
        <p class="fig-meta">${[f.categoria, f.tamano].filter(Boolean).map(esc).join(", ")}</p>      </div>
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
    const img = dialog.querySelector(".dlg-img");
    const verFoto = (n) => {
      img.src = src(f.fotos[n]);
      img.alt = `${f.nombre}, foto ${n + 1} de ${f.fotos.length}`;
      thumbs.querySelectorAll("button").forEach((t, k) => t.setAttribute("aria-current", k === n));
    };
    const thumbs = dialog.querySelector(".dlg-thumbs");
    thumbs.innerHTML = f.fotos.length > 1
      ? f.fotos.map((x, n) => `<button type="button" aria-label="Ver foto ${n + 1}"><img src="${src(x)}" alt="" /></button>`).join("")
      : "";
    thumbs.onclick = (ev) => {
      const t = ev.target.closest("button");
      if (t) verFoto([...thumbs.children].indexOf(t));
    };
    verFoto(0);
    dialog.querySelector(".dlg-name").textContent = f.nombre;
    dialog.querySelector(".dlg-meta").textContent = [f.categoria, f.tamano].filter(Boolean).join(", ");
    dialog.querySelector(".dlg-text").textContent = f.texto || "";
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
