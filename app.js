/// Array para guardar los nombres
let amigos = [];

// Función para añadir un amigo
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre válido");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    mostrarListaAmigos();
}

// Mostrar lista actualizada
function mostrarListaAmigos() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo) => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Sortear amigo secreto y eliminarlo de la lista
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Ya no quedan nombres para sortear.");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indice];

    // Eliminar del array
    amigos.splice(indice, 1);

    // Mostrar resultado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;

    // Refrescar lista
    mostrarListaAmigos();
}
