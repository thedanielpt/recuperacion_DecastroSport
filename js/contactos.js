export function iniciarContacto() {
    const formulario = document.querySelector(".form-contactos");
    if (!formulario) return;

    const boton = formulario.querySelector(".form-button");
    const mensajeInformativo = document.getElementById("mensaje-informativo");

    boton.addEventListener("click", () => {
        if (formulario.reportValidity()) {
            mensajeInformativo.textContent = "Formulario validado correctamente.";
        } else {
            mensajeInformativo.textContent = "Revisa los campos marcados e inténtalo de nuevo.";
        }
    });
}
