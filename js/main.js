import { iniciarCalculadoras } from "./calculadoras.js";
import { iniciarContacto } from "./contactos.js";
import { insertarFooter } from "./footer.js";
import { insertarHeader } from "./header.js";

function main() {
    insertarHeader();
    insertarFooter();
    iniciarCalculadoras();
    iniciarContacto();
}

main();
