function calcularPrecioFinal(precioBase: number, impuestoPorcentaje?: number): string {
    let precioFinal = precioBase;

    if (impuestoPorcentaje !== undefined) {
        precioFinal = precioBase + precioBase * (impuestoPorcentaje / 100);
    }

    return precioFinal.toFixed(2);
}

// Prueba 1: Sin impuesto (se omite)
console.log(`Precio final (sin impuesto): $${calcularPrecioFinal(25)}`);

// Prueba 2: Con impuesto del 13% (IVA)
console.log(`Precio final (con 13% de impuesto): $${calcularPrecioFinal(25, 13)}`);