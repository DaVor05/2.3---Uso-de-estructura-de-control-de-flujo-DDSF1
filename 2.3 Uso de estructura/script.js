//Arreglo para guardar el historial (6)
let historial = [];

//Función solicitada con argumento (2 y 3)
function evaluarNumero(num) {
    if (num < 0) {
        return { texto: "Número negativo", clase: "rojo" };
    } else if (num >= 0 && num <= 10) {
        return { texto: "Número pequeño", clase: "azul" };
    } else if (num >= 11 && num <= 50) {
        return { texto: "Número mediano", clase: "naranja" };
    } else if (num > 50) {
        return { texto: "Número grande", clase: "verde" };
    }
}

//Lógica del botón Evaluar (6)
document.getElementById("btnEvaluar").onclick = function() {
    const input = document.getElementById("numeroInput");
    const display = document.getElementById("resultado");
    const listaUL = document.getElementById("listaHistorial");
    const valorRaw = input.value;

    //Validaciones (4)
    if (valorRaw === "") {
        display.innerText = "Por favor ingresa un número";
        display.className = "";
        return;
    }

    const num = Number(valorRaw);

    if (isNaN(num)) {
        display.innerText = "Entrada no válida";
        display.className = "";
        return;
    }

    if (num > 1000) {
        display.innerText = "Número demasiado alto";
        display.className = "";
        return;
    }

    //Ejecución (6 y 7)
    const resultado = evaluarNumero(num);
    
    display.innerText = resultado.texto;
    display.className = resultado.clase;

    historial.push(num);

    const nuevoLi = document.createElement("li");
    nuevoLi.innerText = num;
    listaUL.appendChild(nuevoLi);
};

//Lógica del botón Limpiar (8)
document.getElementById("btnLimpiar").onclick = function() {
    const cantidad = historial.length;
    const mayor = cantidad > 0 ? Math.max(...historial) : 0;

    alert(`Evaluaciones realizadas: ${cantidad}\nNúmero mayor ingresado: ${mayor}`);

    // Vaciar elementos (Requisitos Punto 8)
    document.getElementById("numeroInput").value = "";
    document.getElementById("resultado").innerText = "";
    document.getElementById("listaHistorial").innerHTML = "";
    historial = [];
};