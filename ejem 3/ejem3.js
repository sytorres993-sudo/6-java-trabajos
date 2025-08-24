//variables
let estado = prompt(" Cómo esta el semáforo? (a = apagado, b = encendido) ")
let color = prompt ("Que color tiene el semaforo? (Verde = Puede avanzar, Amarillo = Precaución, Rojo = Deténgase)")

if (estado.toLowerCase() === "a"){
console.log("semaforo apagado")
}else if (estado.toLowerCase() === "b"){
    if (color.toLowerCase() == "verde"){
        console.log("Puede avanzar")
    } else if (color.toLowerCase() == "amarillo"){
        console.log("Precaución")
    } else if (color.toLowerCase() == "rojo"){
        console.log("Deténgase")
    } else {
        console.log("Fallo en el dispositivo")
    }
    }else {
        console.log("Estado invalido")
    }
