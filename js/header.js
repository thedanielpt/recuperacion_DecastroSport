
import { el } from "./utils.js";

//Meses del año
const Meses = [
    "Ene", "Feb", "Mar",
    "Abr", "May", "Jun",
    "Jul", "Ago", "Sep",
    "Oct", "Nov", "Dic"
];

//Array que contiene el lso enlaces de las distintas pantallas
const enlaces = [
    { pagina: "HOME", url: "index.html" },
    { pagina: "UTILIDADES", url: "calculadoras.html" },
    { pagina: "CONTACTO", url: "contactos.html" },
];

export function insertarHeader() {

    const header = document.querySelector("header");

    if (!header) {
        console.error("No se ha podido encontrar el header");
        return;
    }

    // Creamos el contenedor del header
    const div = el("div", { clase: "container-header" });

    // Creamos la sección de navegación del header
    const nav = el("nav", { clase: "navbar" });

    // Metemos el nav dentro del div
    div.appendChild(nav);

    /*** TITULO ***/

    // Creamos el enlace del título
    const enlace = el("a", { atributos: { href: "index.html" } });

    // Creamos el título
    const titulo = el("h1", { texto: "Decastro " });

    // Creamos el span que va a cambiar de color
    const span = el("span", { texto: "SPORTS", clase: "navbar-title" });

    // Introducimos el span dentro del h1
    titulo.appendChild(span);

    // Introducimos el h1 dentro del enlace
    enlace.appendChild(titulo);

    // Introducimos el enlace dentro del nav
    nav.appendChild(enlace);

    /*** MENU NAVBAR ***/

    // Creamos el contenedor del menú
    const navDiv = el("div", { clase: "navbar-menu" });

    // Creamos la lista de navegación
    const ul = el("ul", { clase: "nav-list" });

    /*** LISTA DE ENLACES ***/

    enlaces.forEach(({ pagina, url }) => {

        // Creamos el elemento li
        const li = el("li");

        // Creamos el elemento a junto con su texto y atributos
        const enlace = el("a", {
            texto: pagina,
            atributos: { href: url }
        });

        // Lo metemos dentro del li
        li.appendChild(enlace);

        // Metemos el li dentro de la lista
        ul.appendChild(li);
    });

    // Introducimos la lista dentro del menú
    navDiv.appendChild(ul);

    /*** MINI CALENDARIO ***/

    // Creamos la etiqueta time
    const calendario = el("time", { clase: "mini-calendario", 
        atributos: { id: "mini-calendario", datetime: "" } });

    // Creamos el año
    const anio = el("span", { texto: "AAAA", clase: "cal-anio" });

    // Creamos el día
    const dia = el("span", { texto: "--", clase: "cal-dia" });

    // Creamos el mes
    const mes = el("span", { texto: "mes", clase: "cal-mes" });

    // Introducimos los elementos dentro del calendario
    calendario.append(anio, dia, mes);

    // Introducimos el calendario dentro del menú
    navDiv.appendChild(calendario);

    // Introducimos el menú dentro del nav
    nav.appendChild(navDiv);

    /*** INSERTAR HEADER ***/

    // Introducimos el contenedor dentro del header
    header.appendChild(div);

    //Cargamos el calendario con la fecha
    cargarCalendario();
}

//Carga el calendario con la fecha del dia de hoy con el objeto Date
export function cargarCalendario() {

    const date = new Date();

    const anio = document.querySelector(".cal-anio");
    const mes = document.querySelector(".cal-mes");
    const dia = document.querySelector(".cal-dia");

    if (!anio || !mes || !dia) return;

    anio.textContent = date.getFullYear();
    mes.textContent = Meses[date.getMonth()];
    dia.textContent = date.getDate();
}