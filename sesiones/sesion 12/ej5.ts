
function construirMensaje(...fragmentos: string[]): string {
    return fragmentos
        .map((parte) => parte.trim())
        .filter((parte) => parte.length > 0)
        .join(" ");
}

// Pruebas
const mensaje1 = construirMensaje(
    "Estimado estudiante,",
    "su constancia de notas",
    "está lista para retiro."
);
const mensaje2 = construirMensaje("Recordatorio:", "inscripcion abierta", "hasta el viernes.");

console.log(mensaje1);
console.log(mensaje2);