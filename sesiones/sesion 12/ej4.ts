function obtenerMayorVenta(...ventas: number[]): number | null {
    if (ventas.length === 0) {
        return null;
    }

    return Math.max(...ventas);
}

// Pruebas
const mayor1 = obtenerMayorVenta(120.5, 450.0, 89.99, 310.25);
console.log(
    mayor1 !== null
        ? `Mayor venta del dia: $${mayor1.toFixed(2)}`
        : "No se registraron ventas para evaluar."
);

const mayorVacio = obtenerMayorVenta();
console.log(
    mayorVacio !== null
        ? `Mayor venta del dia: $${mayorVacio.toFixed(2)}`
        : "No se registraron ventas: no hay un valor maximo disponible."
);