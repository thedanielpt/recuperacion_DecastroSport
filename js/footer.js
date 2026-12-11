import { el } from "./utils.js";

export function insertarFooter() {

    // Buscamos el footer en el HTML
    const footer = document.querySelector("footer");

    if (!footer) {
        console.error("No se ha podido encontrar el footer");
        return;
    }

    /*** CONTENEDOR FOOTER ***/

    // Creamos el contenedor principal
    const div = el("div", { clase: "footer-container" });

    /*** TITULO ***/

    // Creamos el título del footer
    const titulo = el("h4", { texto: "Asociación deportiva DeCastro SPORTS" });

    // Introducimos el título dentro del contenedor
    div.appendChild(titulo);

    /*** AUTOR ***/

    // Creamos el párrafo del autor
    const autor = el("p", {
        texto: "Web desarrollada por: Daniel Pamies Teruel" });

    // Introducimos el autor dentro del contenedor
    div.appendChild(autor);

    /*** AVISO LEGAL ***/

    // Creamos el párrafo del aviso legal
    const parrafoLegal = el("p");

    // Creamos el enlace del aviso legal
    const enlaceLegal = el("a", { texto: "Aviso legal", clase: "legal-link",
        atributos: { href: "aviso_legal.html" } });

    enlaceLegal.addEventListener("click", evento => {
        const ventana = window.open(
            enlaceLegal.href, "avisoLegal",
            "popup,width=700,height=500,toolbar=no,location=no,menubar=no,scrollbars=no",
        );

        if (!ventana) {
            throw new Error("la ventana no se ha podido abrir por un error");
        }

        //Evita que la pagina donde llames al aviso, tambien cambie a ese archivo
        evento.preventDefault();
    });

    // Creamos el texto que aparece después del enlace
    const textoLegal = document.createTextNode(
        " --- se abrira en una ventana sin barras de scroll ni de menu" );

    // Introducimos el enlace dentro del párrafo
    parrafoLegal.appendChild(enlaceLegal);

    // Introducimos el texto dentro del párrafo
    parrafoLegal.appendChild(textoLegal);

    // Introducimos el párrafo dentro del contenedor
    div.appendChild(parrafoLegal);

    // Introducimos el contenedor dentro del footer
    footer.appendChild(div);
}
