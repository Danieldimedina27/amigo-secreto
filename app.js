const inputAmigo = document.getElementById("amigo");
const ulListaamigos = document.getElementById("listaAmigos");
const resultado = document.getElementById("resultado");

const listaAmigos = [];

function agregarAmigo() {
  const nombre = inputAmigo.value.trim();

  if (nombre === "") {
    alert("Por favor ingresa un nombre válido");
    return;
  }

  listaAmigos.push(nombre);
  ulListaamigos.innerHTML += `<li>${nombre}</li>`;
  inputAmigo.value = "";
}

function sortearAmigo() {
  if (listaAmigos.length === 0) {
    alert("No hay amigos en la lista para sortear");
    return;
  }

  const random = Math.floor(Math.random() * listaAmigos.length);
  const amigoSecreto = listaAmigos[random];
  resultado.innerHTML = `<p>Tu amigo secreto es: ${amigoSecreto}</p>`;
}
