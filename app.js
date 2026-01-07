const canvas = document.getElementById("juego");
const ctx = canvas.getContext("2d");

const tamanoCuadro = 20;
let setIntervalId;

// 🐍 Serpiente
let serpiente = [
    { x: 10 * tamanoCuadro, y: 10 * tamanoCuadro }
];

// ➡️ Dirección inicial
let direccion = { x: 0, y: 0 };

// 🍎 Comida
let comida = generarComida();

let puntuacion = 0;
let puntuacionMaalta = localStorage.getItem("Puntuacion Maxima") || 0;

// 🎮 CONTROLES
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && direccion.y === 0) {
        direccion = { x: 0, y: -tamanoCuadro };
    } else if (event.key === "ArrowDown" && direccion.y === 0) {
        direccion = { x: 0, y: tamanoCuadro };
    } else if (event.key === "ArrowLeft" && direccion.x === 0) {
        direccion = { x: -tamanoCuadro, y: 0 };
    } else if (event.key === "ArrowRight" && direccion.x === 0) {
        direccion = { x: tamanoCuadro, y: 0 };
    }
});

// 🔁 BUCLE DEL JUEGO
function bucleJuego() {
    moverSerpiente();

    if (verificarColisiones()) {
        clearInterval(setIntervalId);
        alert("Game Over");
        return;
    }

    dibujar();
}

// 🐍 MOVER SERPIENTE
function moverSerpiente() {
    const nuevaCabeza = {
        x: serpiente[0].x + direccion.x,
        y: serpiente[0].y + direccion.y
    };

    serpiente.unshift(nuevaCabeza);

    if (nuevaCabeza.x === comida.x && nuevaCabeza.y === comida.y) {
        comida = generarComida();
    } else {
        serpiente.pop();
    }
}

// 💥 COLISIONES
function verificarColisiones() {
    const cabeza = serpiente[0];

    // Paredes
    if (
        cabeza.x < 0 ||
        cabeza.x >= canvas.width ||
        cabeza.y < 0 ||
        cabeza.y >= canvas.height
    ) {
        return true;
    }

    // Cuerpo
    for (let i = 1; i < serpiente.length; i++) {
        if (cabeza.x === serpiente[i].x && cabeza.y === serpiente[i].y) {
            return true;
        }
    }

    return false;
}

// 🎨 DIBUJAR
function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Comida
    ctx.fillStyle = comida.color;
    ctx.fillRect(comida.x, comida.y, tamanoCuadro, tamanoCuadro);

    // Serpiente
    ctx.fillStyle = "lime";
    serpiente.forEach(segmento => {
        ctx.fillRect(segmento.x, segmento.y, tamanoCuadro, tamanoCuadro);
    });
}

// 🍎 COMIDA
function generarComida() {
    return {
        x: Math.floor(Math.random() * (canvas.width / tamanoCuadro)) * tamanoCuadro,
        y: Math.floor(Math.random() * (canvas.height / tamanoCuadro)) * tamanoCuadro,
        color: colorAleatorio()
    };
}

// 🌈 COLOR
function colorAleatorio() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// ▶️ INICIAR JUEGO
dibujar();
setIntervalId = setInterval(bucleJuego, 60);