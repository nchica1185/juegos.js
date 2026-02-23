const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let puntos = 0;
let ronda = 1;

function aleatorio() {
    return Math.floor(Math.random() * 3) + 1;
}

function hacerPregunta() {
    let pregunta = aleatorio();

    console.log("Ronda " + ronda);

    if (pregunta === 1) {
        console.log("¿Capital de Colombia?");
        console.log("1. Bogotá  2. Lima  3. Caracas");
        rl.question("Respuesta: ", function(res) {
            if (res == "1") {
                console.log("Correcto");
                puntos++;
            } else {
                console.log("Incorrecto");
            }
            siguienteRonda();
        });
    } else if (pregunta === 2) {
        console.log("¿Planeta rojo?");
        console.log("1. Venus  2. Marte  3. Júpiter");
        rl.question("Respuesta: ", function(res) {
            if (res == "2") {
                console.log("Correcto");
                puntos++;
            } else {
                console.log("Incorrecto");
            }
            siguienteRonda();
        });
    } else {
        console.log("¿5 + 7 es?");
        console.log("1. 10  2. 11  3. 12");
        rl.question("Respuesta: ", function(res) {
            if (res == "3") {
                console.log("Correcto");
                puntos++;
            } else {
                console.log("Incorrecto");
            }
            siguienteRonda();
        });
    }
}

function siguienteRonda() {
    console.log("Puntos: " + puntos);
    console.log("-------------------");

    if (ronda === 3) {
        rl.question("¿Deseas plantarte o seguir? (plantarse/seguir): ", function(opcion) {
            if (opcion === "plantarse") {
                console.log("Te plantaste con " + puntos + " puntos.");
                finJuego();
            } else if (opcion === "seguir") {
                ronda++;
                hacerPregunta();
            } else {
                console.log("Opción no válida.");
                finJuego();
            }
        });
    } else {
        ronda++;
        if (ronda <= 5) {
            hacerPregunta();
        } else {
            finJuego();
        }
    }
}

function finJuego() {
    console.log("Juego terminado");
    console.log("Puntaje final: " + puntos);
    rl.close();
}

console.log("=== QUIZ DE CULTURA GENERAL ===");
hacerPregunta();
