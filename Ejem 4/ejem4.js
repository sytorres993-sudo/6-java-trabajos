// === OPCIÓN 1: Usar prompt (en navegador) ===
if (typeof prompt !== "undefined") {
    let codigo = prompt("Ingrese su código alfanumérico:");
    validarCodigo(codigo);
}

// === OPCIÓN 2: Usar readline (en Node.js) ===
else {
    const readline = require("readline");
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Ingrese su código alfanumérico: ", (codigo) => {
        validarCodigo(codigo);
        rl.close();
    });
}

// === Función que valida el código en ambos casos ===
function validarCodigo(codigo) {
    let patron = /^[a-zA-Z][0-9]{5}$/;

    if (patron.test(codigo)) {
        let letra = codigo.charAt(0).toUpperCase();

        if (letra === "O") {
            console.log("Bienvenido. Diríjase a la zona Oriental.");
        } else if (letra === "T") {
            console.log("Bienvenido. Diríjase a la zona Occidental.");
        } else if (letra === "S") {
            console.log("Bienvenido. Diríjase a la zona Sur.");
        } else if (letra === "N") {
            console.log("Bienvenido. Diríjase a la zona Norte.");
        } else {
            console.log("Código inválido. Por favor verifique e intente nuevamente.");
        }

    } else {
        console.log("Código inválido. Por favor verifique e intente nuevamente.");
    }
}