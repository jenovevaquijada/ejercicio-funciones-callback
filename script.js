// EJERCICIO 1
function mostrarMensaje(esValido) {
    if (esValido) {
        console.log("Ud. ingresó un número correcto");
    } else {
        console.log("Ud. ingresó caracteres incorrectos");
    }
}

function validar_numero(callback) {
    let dato = prompt("Ingresa un número:");
    if (dato !== null && dato.trim() !== "" && !isNaN(dato)) {
        callback(true);
    } else {
        callback(false);
    }
}

function ejecutarEjercicio1() {
    validar_numero(mostrarMensaje);
}

// EJERCICIO 2
function calcular_y_avisar_despues(numero, callback) {
    let sumatoria = 0;
    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            sumatoria += i;
        }
    }
    console.log("Calculando sumatoria de impares... espera 5 segundos.");
    setTimeout(() => {
        callback(sumatoria);
    }, 5000);
}

function miCallbackAviso(N) {
    console.log(`El valor de la sumatoria es ${N}. Este resultado se obtuvo hace 5 segundos`);
}

function ejecutarEjercicio2() {
    let num = parseInt(prompt("Ingrese número para sumar impares (Ej: 5):"));
    if (!isNaN(num)) {
        calcular_y_avisar_despues(num, miCallbackAviso);
    }
}

// EJERCICIO 3
function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    let totalGeneral = 0;
    let sumaParcial = 0;

    for (let i = 1; i <= numero; i++) {
        sumaParcial += i;
        totalGeneral += sumaParcial;
    }

    if (totalGeneral < 1000) {
        callback(numero, totalGeneral);
    } else {
        callback_error(totalGeneral);
    }
}

const exitoCallback = (num, res) => {
    console.log(`Las sumatorias sucesivas de ${num} es ${res}`);
};

const errorCallback = (res) => {
    console.log(`El número sobrepasa el objetivo de la función. Resultado obtenido: ${res}`);
};

function ejecutarEjercicio3() {
    let num = parseInt(prompt("Ingrese número para sumatorias sucesivas (Ej: 5 da 35):"));
    if (!isNaN(num)) {
        calcular_y_avisar_dependiendo(num, exitoCallback, errorCallback);
    }
}