const $ = (id) => document.getElementById(id);

// ===== Formulario de contacto =====
// Abre el programa de correo del cliente con el mensaje ya escrito.
const CONTACT_EMAIL = "kurofil3d@gmail.com";

$("contact-form")?.addEventListener("submit", (e) => {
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
