// --------- Scroll arriba con logo ---------
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --------- Botones WhatsApp dinámicos ---------
document.addEventListener("DOMContentLoaded", () => {
  const telefono = "573057401471"; // <-- Cambia a tu número de WhatsApp
  const botones = document.querySelectorAll(".whatsapp-btn");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const producto = boton.getAttribute("data-producto");
      const mensaje = `Hola, quiero comprar ${producto}`;
      const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank"); // abre en nueva pestaña
    });
  });
});

// --------- Recomendación extra: animar productos al aparecer ---------
const productos = document.querySelectorAll(".producto");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

productos.forEach(producto => observer.observe(producto));
