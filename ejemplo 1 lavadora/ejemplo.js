 
        // Mostrar menú
        console.log("===== Ejemplo - Alquiler de lavadoras =====");
        console.log("1. Alquilar lavadora pequeña (3.000 por hora)");
        console.log("2. Alquilar lavadora grande (4.000 por hora)");
        console.log("Elija una opción (1 o 2): ");
        let opción = prompt("ingrese 1 o 2")

        // Preguntar horas
        console.log("¿Cuántas horas desea alquilar la lavadora? ");
        let x = prompt("ingrese cantidad de horas")

        // Calcular costo según opción
        if (opcion == 1) {
            y = x * 3000;
        } else if (opcion == 2) {
            y = x * 4000;
        } else {
            console.log("Opción inválida");
            return; // salir del programa
        }

        // Aplicar descuento si son más de 10 horas
        if (x > 10) {
            z = y - (y * 0.03); // descuento del 3%
            console.log("Total con descuento (más de 10 horas): $" + z);
        } else {
            console.log("Total a pagar: $" + y);
        }
    