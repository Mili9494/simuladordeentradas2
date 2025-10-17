// Simulador de Entradas con DOM, Eventos y localStorage

// Array para guardar las compras
let compras = JSON.parse(localStorage.getItem("compras")) || [];

// Capturamos elementos del DOM
const form = document.getElementById("formCompra");
const resultadoDiv = document.getElementById("resultado");

// Evento principal del formulario
form.addEventListener("submit", (event) => {
  event.preventDefault(); // evita que se recargue la página

  const nombre = document.getElementById("nombre").value;
  const tipoEntrada = parseInt(document.getElementById("tipoEntrada").value);
  const cantidad = parseInt(document.getElementById("cantidad").value);

  if (nombre === "" || isNaN(cantidad) || cantidad <= 0) {
    resultadoDiv.textContent = "Por favor completá todos los campos correctamente.";
    return;
  }

  // Procesamiento de la compra
  const subtotal = tipoEntrada * cantidad;
  let descuento = 0;

  if (cantidad >= 4) {
    descuento = subtotal * 0.10;
  }

  const total = subtotal - descuento;

  // Guardamos el resultado en localStorage
  const compra = { nombre, tipoEntrada, cantidad, subtotal, descuento, total };
  compras.push(compra);
  localStorage.setItem("compras", JSON.stringify(compras));

  // Mostramos resultado en el DOM
  resultadoDiv.innerHTML = `
    <p>🎫 <strong>${nombre}</strong>, tu compra se registró correctamente.</p>
    <p>Total a pagar: <strong>$${total}</strong></p>
    <p>Descuento aplicado: $${descuento}</p>
  `;

  form.reset(); // limpia el formulario
});
