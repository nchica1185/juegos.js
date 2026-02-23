const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let puntos = 0;

console.log("=== QUIZ DE FUTBOL ===");

// Pregunta 1
console.log("1. ¿Cuántos jugadores hay en un equipo en cancha?");
console.log("a) 11");
console.log("b) 9");
console.log("c) 7");

rl.question("Respuesta: ", function(respuesta1) {
    if (respuesta1 == "a") {
        console.log("Respuesta correcta");
        puntos++;
    } else {
        console.log("Respuesta incorrecta");
    }

    // Pregunta 2
    console.log("\n2. ¿Qué país ganó el mundial 2022?");
    console.log("a) Brasil");
    console.log("b) Argentina");
    console.log("c) Francia");

    rl.question("Respuesta: ", function(respuesta2) {
        if (respuesta2 == "b") {
            console.log("Respuesta correcta");
            puntos++;
        } else {
            console.log("Respuesta incorrecta");
        }

        // Pregunta 3
        console.log("\n3. ¿Cuántos minutos dura un partido de fútbol?");
        console.log("a) 60");
        console.log("b) 80");
        console.log("c) 90");

        rl.question("Respuesta: ", function(respuesta3) {
            if (respuesta3 == "c") {
                console.log("Respuesta correcta");
                puntos++;
            } else {
                console.log("Respuesta incorrecta");
            }

            console.log("\nPuntaje final: " + puntos);
            rl.close();
        });
    });
});