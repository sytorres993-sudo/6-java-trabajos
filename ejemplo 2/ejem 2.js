// Preguntar a qué revista se suscribe
let revista = prompt("¿A cuál revista desea suscribirse? (a = Dinero, b = National Geographic, c = American Journal)");
let meses = parseInt(prompt("¿Por cuántos meses desea la suscripción? (3, 6 o 12)"));

let g = 0; // total
let h = 0; // total con claro

// Calcular precio según revista y meses
if (revista.toLowerCase() === "a") {
    if (meses === 3) {
        g = 6;
    } else if (meses === 6) {
        g = 11;
    } else if (meses === 12) {
        g = 20;
    }
} else if (revista.toLowerCase() === "b") {
    if (meses === 3) {
        g = 10;
    } else if (meses === 6) {
        g = 13;
    } else if (meses === 12) {
        g = 22;
    }
} else if (revista.toLowerCase() === "c") {
    if (meses === 3) {
        g = 12;
    } else if (meses === 6) {
        g = 18;
    } else if (meses === 12) {
        g = 30;
    }
} else {
    console.log("Revista inválida");
}

// Preguntar operador celular
let operador = prompt("¿Cuál es su operador de celular?");
if (operador.toLowerCase() === "claro") {
    h = g - (g * 0.05); // descuento del 5%
} else {
    h = g;
}

// Mostrar resultados
if (g > 0) {
    console.log("Total sin descuento: $" + g);
    console.log("Total a pagar con operador " + operador + ": $" + h);
}