function generarSaludoUnivo(nombre: string): string {
    return `¡Hola, ${nombre}! Te damos una cordial bienvenida a la Universidad de Oriente (UNIVO).`;
}

// Guardar el retorno en variables y mostrarlo
const saludo1: string = generarSaludoUnivo("Odir Raymundo");
const saludo2: string = generarSaludoUnivo("Sucely Elizabeth");

console.log(saludo1);
console.log(saludo2);