function calcularPromedio(...notas: number[]): number {
    if (notas.length === 0) {
        return 0;
    }

    const suma = notas.reduce((total, nota) => total + nota, 0);
    return suma / notas.length;
}

// Pruebas
console.log("Promedio (4 notas):", calcularPromedio(8.0, 9.0, 7.5, 8.5).toFixed(2));
console.log("Promedio (2 notas):", calcularPromedio(10.0, 9.0).toFixed(2));
console.log("Promedio (sin notas):", calcularPromedio().toFixed(2));