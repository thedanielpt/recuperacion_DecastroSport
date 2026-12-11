const formulario = document.querySelector(".form-contactos");
const mensajeInformativo = document.getElementById("mensaje-informativo");

window.validarForm = function () {
    mensajeInformativo.textContent = "";
    if (formulario.reportValidity()) {
        mensajeInformativo.textContent = "Formulario validado correctamente.";
    } else {
        mensajeInformativo.textContent = "Revisa los campos marcados e inténtalo de nuevo.";
    }
};
