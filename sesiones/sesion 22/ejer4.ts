type LineaOrdenPupusas = [string, number, number];

function calcularCobroPupusas(orden: LineaOrdenPupusas): void {
    const producto = orden[0];
    const precioUnitario = orden[1];
    const cantidadOrdenada = orden[2];
    const total = precioUnitario * cantidadOrdenada;

    console.log("Producto:", producto);
    console.log("Precio unitario: $" + precioUnitario.toFixed(2));
    console.log("Cantidad ordenada:", cantidadOrdenada);
    console.log("Total a pagar: $" + total.toFixed(2));
}

const ordenPupusas: LineaOrdenPupusas = ["Pupusas revueltas", 0.75, 6];
calcularCobroPupusas(ordenPupusas);