// app.js

// ---------------------
// --- DOM Elements ---
// ---------------------
const nombreAmigoInput = document.getElementById('nombre-amigo');
const listaAmigosElement = document.getElementById('listaAmigos');
const resultadoElement = document.getElementById('resultado');
const botonAgregar = document.querySelector('.button-add');
const botonSortear = document.querySelector('.button-draw');
const botonReiniciar = document.querySelector('.button-reset');

// --------------------
// --- App State ---
// --------------------
let amigos = [];

// -----------------------
// --- Event Listeners ---
// -----------------------
botonAgregar.addEventListener('click', agregarAmigo);
botonSortear.addEventListener('click', realizarSorteo);
botonReiniciar.addEventListener('click', reiniciarJuego);

// Permite agregar amigos con la tecla "Enter"
nombreAmigoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
});

// -----------------
// --- Functions ---
// -----------------

/**
 * Agrega un nuevo amigo a la lista.
 * Valida que el nombre no esté vacío y no sea un duplicado.
 */
function agregarAmigo() {
    const nombre = nombreAmigoInput.value.trim();

    // Validación 1: El nombre no puede estar vacío.
    if (nombre === '') {
        alert('Por favor, escribe un nombre válido.');
        return;
    }

    // Validación 2: El nombre no debe estar ya en la lista.
    if (amigos.includes(nombre)) {
        alert('Este nombre ya ha sido agregado. Intenta con uno diferente.');
        nombreAmigoInput.value = '';
        return;
    }

    // Agrega el amigo al array y actualiza la interfaz.
    amigos.push(nombre);
    actualizarListaAmigos();

    // Limpia el campo de texto para el siguiente nombre.
    nombreAmigoInput.value = '';
    nombreAmigoInput.focus();
}

/**
 * Actualiza la lista de amigos mostrada en la pantalla.
 */
function actualizarListaAmigos() {
    listaAmigosElement.innerHTML = ''; // Limpia la lista para evitar duplicados visuales.
    amigos.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        li.className = 'name-list-item'; // Clase para dar estilo a cada amigo.
        listaAmigosElement.appendChild(li);
    });
}

/**
 * Realiza el sorteo del Amigo Secreto.
 * Valida que haya suficientes participantes.
 */
function realizarSorteo() {
    // Validación: Se necesitan al menos 3 personas para un sorteo con sentido.
    if (amigos.length < 3) {
        alert('Debes agregar al menos 3 amigos para realizar el sorteo.');
        return;
    }

    // Usa el algoritmo Fisher-Yates para un sorteo aleatorio y justo.
    const sorteo = [...amigos];
    for (let i = sorteo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sorteo[i], sorteo[j]] = [sorteo[j], sorteo[i]]; // Intercambio de elementos.
    }

    mostrarResultados(sorteo);
}

/**
 * Muestra las parejas del Amigo Secreto en la pantalla.
 * @param {string[]} sorteo - El array de amigos ya barajado.
 */
function mostrarResultados(sorteo) {
    resultadoElement.innerHTML = ''; // Limpia resultados anteriores.
    for (let i = 0; i < sorteo.length; i++) {
        // El último de la lista le regala al primero para cerrar el círculo.
        const amigoSecreto = (i === sorteo.length - 1) ? sorteo[0] : sorteo[i + 1];

        const p = document.createElement('p');
        p.textContent = `${sorteo[i]} 🎁 → ${amigoSecreto}`;
        resultadoElement.appendChild(p);
    }
}

/**
 * Reinicia el juego, limpiando el estado y la interfaz.
 */
function reiniciarJuego() {
    amigos = [];
    actualizarListaAmigos();
    resultadoElement.innerHTML = '';
    alert('El juego ha sido reiniciado. ¡Puedes comenzar de nuevo!');
}