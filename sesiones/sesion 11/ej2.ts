function calcularPrecioConDescuento(precio: number, porcentajeDescuento: number = 10): number {
    const descuento = precio * (porcentajeDescuento / 100);
    return precio - descuento;
}

// Prueba 1: Descuento predeterminado
const compra1 = calcularPrecioConDescuento(40);
console.log(`Compra 1 (10% desc. predeterminado): $${compra1.toFixed(2)}`);

// Prueba 2: Porcentaje distinto 
const compra2 = calcularPrecioConDescuento(40, 25);
console.log(`Compra 2 (25% desc. promocional): $${compra2.toFixed(2)}`);