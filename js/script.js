// Declaracion de variables, capturamos los elementos por su ID
const objetivo = document.getElementById('objetivo');
const pantalla = document.getElementById('pantalla');
const textoPuntos = document.getElementById('puntos');
const textoVidas = document.getElementById('vidas');

// contadores
let puntos = 0;
let vidas = 3;

// definicion de la funcion de movimiento
function mover() {
    const x = Math.floor(Math.random() * (pantalla.offsetWidth - 100));
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - 100));

    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

// Bucle de tiempo
let intervalo = setInterval(mover, 2000);

// Contador de puntos
objetivo.addEventListener('click', function(evento) {
    
    evento.stopPropagation();
    
    puntos = puntos + 1;
    textoPuntos.innerText = puntos;

    mover();
});

// Contador de vidas
pantalla.addEventListener("click", function() {

    vidas = vidas - 1;
    textoVidas.innerText = vidas;

    // 👉 Feedback visual de daño
    pantalla.classList.add("danio");

    setTimeout(() => {
        pantalla.classList.remove("danio");
    }, 200); // 200ms

    if (vidas <= 0) {
        clearInterval(intervalo);
        alert("Game Over. Tus puntos: " + puntos);
        location.reload();
    }
});

