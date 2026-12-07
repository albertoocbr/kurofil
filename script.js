// ===== Calculadora de presupuesto orientativo =====
// PRECIOS DE EJEMPLO: cámbialos por los tuyos.
// El precio por gramo de cada material está en index.html (value de cada opción de material).
const CONFIG = {
  costeFijo: 3,        // € por pedido (preparación, laminado)
  minimoPorPieza: 2,   // € mínimo por unidad
  margen: 2.2,         // multiplicador sobre el coste de material
  descuentoVolumen: [  // [unidades a partir de, descuento]
    [50, 0.20],
    [10, 0.10],
  ],
};

const $ = (id) => document.getElementById(id);
const fmt = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const form = $("quote-form");
const uds = $("q-uds");

function calcular() {
  const precioGramo = parseFloat(form.material.value);
  const calidad = parseFloat(form.calidad.value);
  const peso = parseInt($("q-peso").value, 10);
  const n = Math.min(500, Math.max(1, parseInt(uds.value, 10) || 1));

  $("q-peso-out").textContent = `${peso} g`;

  const porPieza = Math.max(CONFIG.minimoPorPieza, peso * precioGramo * CONFIG.margen * calidad);
  const descuento = (CONFIG.descuentoVolumen.find(([min]) => n >= min) || [0, 0])[1];
  const piezaFinal = porPieza * (1 - descuento);
  const total = CONFIG.costeFijo + piezaFinal * n;

  $("q-precio").textContent = fmt.format(total);
  $("q-detalle").textContent = n > 1
    ? `${n} piezas a ${fmt.format(piezaFinal)} cada una${descuento ? `, con un ${descuento * 100} % de descuento` : ""}.`
    : "";
}

form.addEventListener("input", calcular);
$("q-menos").addEventListener("click", () => { uds.value = Math.max(1, (+uds.value || 1) - 1); calcular(); });
$("q-mas").addEventListener("click", () => { uds.value = Math.min(500, (+uds.value || 1) + 1); calcular(); });
uds.addEventListener("blur", () => { uds.value = Math.min(500, Math.max(1, parseInt(uds.value, 10) || 1)); });
calcular();

// ===== Formulario de contacto =====
// Abre el programa de correo del cliente con el mensaje ya escrito.
const CONTACT_EMAIL = "kurofil3d@gmail.com";

$("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const asunto = encodeURIComponent(`Presupuesto impresión 3D - ${data.get("nombre")}`);
  const cuerpo = encodeURIComponent(`${data.get("mensaje")}\n\n${data.get("nombre")} <${data.get("email")}>`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${asunto}&body=${cuerpo}`;
  $("contact-status").textContent = "Se ha abierto tu programa de correo con el mensaje. Solo falta enviarlo.";
});

// ===== Navegación =====
const nav = $("nav");
const menuBtn = $("menu-btn");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Cerrar" : "Menú";
});
$("menu").addEventListener("click", (e) => {
  if (e.target.tagName === "A" && nav.classList.contains("open")) menuBtn.click();
});

$("year").textContent = new Date().getFullYear();
