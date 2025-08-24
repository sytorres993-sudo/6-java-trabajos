// Pedir datos al cliente
let cedula = prompt("Ingrese su cédula: ");
let monto = parseFloat(prompt("Ingrese el monto de su compra: "));

let saldo = 100; // saldo inicial
let puntosOtorgados = 0;

// Reglas de acumulación de puntos
if (monto < 100000) {
    puntosOtorgados = 100;
} else if (monto > 100000 && monto < 500000) {
    puntosOtorgados = 250;
} else if (monto > 500000) {
    puntosOtorgados = 400;
} else if (monto === 100000) {
    puntosOtorgados = 100;
} else if (monto === 500000) {
    puntosOtorgados = 250;
}

// Actualizar saldo
saldo += puntosOtorgados;

// Mostrar resultados
console.log("Cédula: " + cedula);
console.log("Monto de compra: $" + monto.toLocaleString("es-CO"));
console.log("Puntos otorgados: " + puntosOtorgados);
console.log("Nuevo saldo: " + saldo);

// Evaluar si alcanzó beneficio
if (saldo >= 500) {
    let descuento = monto * 0.20;
    console.log("¡Felicidades! Tienes un descuento pendiente de $" 
        + descuento.toLocaleString("es-CO") 
        + " para tu próxima compra (20%).");
} else {
    let faltan = 500 - saldo;
    console.log("Sigue acumulando. Te faltan " + faltan + " puntos para llegar a 500.");
}