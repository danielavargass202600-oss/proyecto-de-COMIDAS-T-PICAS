function mostrarIngredientes(id) {
  const lista = document.getElementById(id);
  if (lista.style.display === "none" || lista.style.display === "") {
    lista.style.display = "block";
  } else {
    lista.style.display = "none";
  }
}
