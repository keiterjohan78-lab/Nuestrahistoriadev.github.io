function aceptar() {
  document.getElementById("respuesta").innerHTML =
    "💖 Sabía que dirías que sí.";

  const modal = document.getElementById("modal");
  modal.style.display = "flex";

  const music = document.getElementById("music");
  if (music) music.play();
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

function rechazar() {
  alert("Eso no es una opción 😏");
}

document.getElementById("reject").addEventListener("click", rechazar);