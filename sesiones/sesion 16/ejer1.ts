function duplicarPrecio(precio: number): number {
    precio = precio * 2;
    return precio;
}

const precioOriginal: number = 15;
console.log("Antes de llamar a la funcion:", precioOriginal);

const precioDuplicado: number = duplicarPrecio(precioOriginal);
console.log("Resultado retornado:", precioDuplicado);
console.log("Despues de llamar a la funcion:", precioOriginal);