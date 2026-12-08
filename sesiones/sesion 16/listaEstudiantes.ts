const presentes: string[] = ["Ane", "Carlitos", "Marito"];

function agregarEstudiante(lista: string[], nuevoEstudiante: string): void {
    lista.push(nuevoEstudiante);
}

console.log("Antes de agregar:", presentes, "| Cantidad:", presentes.length);
agregarEstudiante(presentes, "Lucia");
console.log("Despues de agregar:", presentes, "| Cantidad:", presentes.length);