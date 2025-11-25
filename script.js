// --- CAMBIAR TEXTO AL HACER CLIC ---
document.getElementById("cambiarTexto").addEventListener("click", function() {
  document.getElementById("miParrafo").textContent = "¡El texto ha cambiado! 🚗💨";
});

// --- VALIDAR FORMULARIO ---
document.getElementById("validarBtn").addEventListener("click", function() {
  let nombre = document.getElementById("nombre").value;

  if (nombre.trim() === "") {
    alert("⚠️ Por favor, escribe tu nombre antes de enviar.");
  } else {
    alert("✅ ¡Gracias, " + nombre + "! Tu registro fue exitoso.");
  }
});
