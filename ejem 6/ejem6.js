// Paso 1: pedir operador
let operador = prompt("Ingrese el operador (Claro, Tigo, Movistar):").toLowerCase();

// Paso 2: pedir tipo de operación
let tipo = prompt("Ingrese el tipo de operación (recarga o paquete):").toLowerCase();

let monto = 0;
let resultado = "";

// --- Validación según tipo de operación ---
if (tipo === "recarga") {
    // Pedir monto
    monto = parseInt(prompt("Ingrese el monto de la recarga (debe ser mayor a 10000):"));

    if (monto > 10000) {
        resultado = "Recarga exitosa de $" + monto.toLocaleString("es-CO") 
                  + " en " + operador.charAt(0).toUpperCase() + operador.slice(1);
    } else {
        resultado = "Error: el monto debe ser mayor a $10.000.";
    }

} else if (tipo === "paquete") {
    // --- Paquetes ---
    if (operador === "claro") {
        let paquete = prompt("Ingrese el paquete (CV = $12.000, CA = $20.000):").toUpperCase();
        if (paquete === "CV") {
            monto = 12000;
            resultado = "Compra exitosa del paquete CV por $" + monto.toLocaleString("es-CO");
        } else if (paquete === "CA") {
            monto = 20000;
            resultado = "Compra exitosa del paquete CA por $" + monto.toLocaleString("es-CO");
        } else {
            resultado = "Código de paquete inválido para Claro.";
        }

    } else if (operador === "tigo") {
        let paquete = prompt("Ingrese el paquete (TA = $22.000, TB = $30.000):").toUpperCase();
        if (paquete === "TA") {
            monto = 22000;
            resultado = "Compra exitosa del paquete TA por $" + monto.toLocaleString("es-CO");
        } else if (paquete === "TB") {
            monto = 30000;
            resultado = "Compra exitosa del paquete TB por $" + monto.toLocaleString("es-CO");
        } else {
            resultado = "Código de paquete inválido para Tigo.";
        }

    } else if (operador === "movistar") {
        resultado = "Paquetes suspendidos para Movistar. Intente con recarga.";
    } else {
        resultado = "Operador inválido.";
    }

} else {
    resultado = "Tipo de operación inválido.";
}

// --- Mostrar resumen ---
console.log("Operador: " + operador.charAt(0).toUpperCase() + operador.slice(1));
console.log("Tipo de operación: " + tipo);
if (monto > 0) {
    console.log("Monto: $" + monto.toLocaleString("es-CO"));
}
console.log("Resultado: " + resultado);