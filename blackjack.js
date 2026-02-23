const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let jugador = 0;
let crupier = 0;

function cartaAleatoria() {
    let carta = Math.floor(Math.random() * 11) + 1;
    return carta;
}

function mostrarEstado() {
    console.log("-------------------");
    console.log("Tus puntos: " + jugador);
    console.log("Puntos del crupier: " + crupier);
    console.log("-------------------");
}

function turnoJugador() {
    if (jugador >= 21) {
        if (jugador === 21) {
            console.log("Tienes 21 puntos.");
        } else {
            jugador = 21;
            console.log("Se ajusta a 21 para no superar el límite.");
        }
        turnoCrupier();
    } else {
        rl.question("¿Deseas pedir carta o plantarte? (pedir/plantarse): ", function(opcion) {
            if (opcion === "pedir") {
                let carta = cartaAleatoria();
                if (jugador + carta > 21) {
                    jugador = 21;
                    console.log("Sacaste una carta: " + carta);
                    console.log("Se ajusta a 21 para no superar el límite.");
                } else {
                    jugador += carta;
                    console.log("Sacaste una carta: " + carta);
                }
                mostrarEstado();
                turnoJugador();
            } else if (opcion === "plantarse") {
                turnoCrupier();
            } else {
                console.log("Opción no válida.");
                turnoJugador();
            }
        });
    }
}

function turnoCrupier() {
    console.log("Turno del crupier...");
    while (crupier < 17) {
        let carta = cartaAleatoria();
        if (crupier + carta > 21) {
            crupier = 21;
            console.log("El crupier saca: " + carta);
            console.log("El crupier se ajusta a 21.");
        } else {
            crupier += carta;
            console.log("El crupier saca: " + carta);
        }
    }

    mostrarEstado();
    resultadoFinal();
}

function resultadoFinal() {
    if (jugador > crupier) {
        console.log("¡GANASTE la partida!");
    } else if (jugador < crupier) {
        console.log("PERDISTE la partida.");
    } else {
        console.log("EMPATE.");
    }
    rl.close();
}

console.log("=== BLACKJACK EN TERMINAL ===");

jugador = cartaAleatoria() + cartaAleatoria();
crupier = cartaAleatoria() + cartaAleatoria();

if (jugador > 21) {
    jugador = 21;
}
if (crupier > 21) {
    crupier = 21;
}

mostrarEstado();
turnoJugador();