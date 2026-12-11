// Elementos de la calculadora de IMC
const inputKilos = document.getElementById("kilos");
const inputEstatura = document.getElementById("estatura");
const respuestaIMC = document.getElementById("response-text-IMC");
const listaIMC = document.querySelectorAll("#lista-IMC li");
const botonIMC = document.getElementById("btn-IMC");

// Elementos de la calculadora de FCM
const inputEdadFCM = document.getElementById("edad");
const selectSexo = document.getElementById("sexo");
const respuestaFCM = document.getElementById("response-text-FCM");
const botonFCM = document.getElementById("btn-FCM");

// Elementos de la calculadora de categoría por edad
const inputNacimiento = document.getElementById("edad-categoria");
const respuestaEdad = document.getElementById("respuesta-edad");
const listaEdad = document.querySelectorAll("#lista-edad li");
const botonEdad = document.getElementById("btn-edad");

// CALCULADORA IMC
function mostrarIMC() {

    respuestaIMC.textContent = "";

    try {

        if (!inputKilos.checkValidity()) {
            throw new Error("Introduce un peso válido");
        }

        if (!inputEstatura.checkValidity()) {
            throw new Error("Introduce una estatura válida");
        }

        const kilos = parseFloat(inputKilos.value);
        
        const estatura = parseFloat(inputEstatura.value) / 100;

        const imc = (kilos / ((estatura) ** 2)).toFixed(2);

        respuestaIMC.textContent = "Tu IMC es " + imc;

        colorearRango(listaIMC, imc);

    } catch (error) {
        colorearRango(listaIMC, NaN);
        respuestaIMC.textContent = error.message;
    }
}


// CALCULADORA FCM
function mostrarFCM() {

    const zonasFCM = document.querySelectorAll("#lista-FCM li");
    const edad = inputEdadFCM.valueAsNumber;
    const sexo = selectSexo.value;

    const fcm_sexos = { hombre: 220, mujer: 226 };

    try {

        if (!Number.isInteger(edad) || edad < 1 || edad > 120) {
            throw new Error("Introduce una edad entera entre 1 y 120 años");
        }

        const fcm = fcm_sexos[sexo] - edad;

        respuestaFCM.textContent = "Tu FCM estimada es " + fcm + " lpm";

        zonasFCM.forEach(zona => {
            const resultado = zona.querySelector(".resultado-zona");
            const desde = Math.round(fcm * Number(zona.dataset.min));
            const hasta = Math.round(fcm * Number(zona.dataset.max));
            resultado.textContent = ` — ${desde}–${hasta} lpm`;
        });

    } catch (error) {
        respuestaFCM.textContent = error.message;
        zonasFCM.forEach(zona => {
            const resultado = zona.querySelector(".resultado-zona");
            resultado.textContent = "";
        });
    }
}


//CALCULADORA EDAD

function mostrarEdad() {

    const nacimiento = inputNacimiento.valueAsNumber;
    const anioActual = new Date().getFullYear();

    respuestaEdad.textContent = "";

    try {

        if (!Number.isInteger(nacimiento) || nacimiento < 1900 || nacimiento > anioActual) {
            throw new Error(`Introduce un año de nacimiento entre 1900 y ${anioActual}`);
        }

        const edad = anioActual - nacimiento;

        respuestaEdad.textContent = `Cumples ${edad} años este año`;

        if (edad < Number(listaEdad[0].dataset.min)) {
            respuestaEdad.textContent += ". Todavía no tienes categoría";
        }

        colorearRango(listaEdad, edad);

    } catch (error) {
        colorearRango(listaEdad, NaN);
        respuestaEdad.textContent = error.message;
    }
}

//Funcion para colorear los parrafos de las calculadoras

function colorearRango(lista, valor) {
    const numero = Number(valor);

    lista.forEach(elemento => {
        elemento.classList.remove("activo");
    });

    if (!Number.isFinite(numero)) {
        return;
    }

    for (const elemento of lista) {

        const min = Number(elemento.dataset.min);
        const max = Number(elemento.dataset.max);

        if (
            (elemento.dataset.min === undefined || numero >= min) &&
            (elemento.dataset.max === undefined || numero < max)
        ) {
            elemento.classList.add("activo");
            break;
        }
    }
}

//Se le añade a los botones el EventListener que el corresponde
botonIMC.addEventListener("click", mostrarIMC);
botonFCM.addEventListener("click", mostrarFCM);
botonEdad.addEventListener("click", mostrarEdad);
