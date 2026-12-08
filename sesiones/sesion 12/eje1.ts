function sumarCalificaciones(...calificaciones: number[]): number {
    return calificaciones.reduce((acumulador, nota) => acumulador + nota, 0);
}

// Tres pruebas con distintas cantidades de argumentos
console.log("Prueba 1 (3 notas):", sumarCalificaciones(7.5, 8.0, 9.2));
console.log("Prueba 2 (5 notas):", sumarCalificaciones(6.5, 7.0, 8.5, 9.0, 7.8));
console.log("Prueba 3 (2 notas):", sumarCalificaciones(8.8, 9.5));