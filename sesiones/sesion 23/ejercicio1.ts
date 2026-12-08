interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;
}

interface ItemCarrito {
    productoId: number;
    cantidad: number;
}

const catalogo: Producto[] = [
    { id: 1, nombre: "Teclado mecanico", precio: 45.0, stock: 10, categoria: "Perifericos" },
    { id: 2, nombre: "Mouse inalambrico", precio: 22.5, stock: 0, categoria: "Perifericos" },
    { id: 3, nombre: "Audifonos USB", precio: 30.0, stock: 8, categoria: "Audio" }
];

catalogo.push({ id: 4, nombre: "Webcam HD", precio: 35.0, stock: 5, categoria: "Video" });

const productosConExistencia = catalogo.filter((p) => p.stock > 0);

function buscarProductoPorId(id: number): Producto | undefined {
    return catalogo.find((p) => p.id === id);
}

const carrito: ItemCarrito[] = [
    { productoId: 1, cantidad: 2 },
    { productoId: 3, cantidad: 1 }
];

const detallePedido = carrito.map((item) => {
    const producto = buscarProductoPorId(item.productoId);
    if (!producto) {
        return null;
    }
    return {
        nombre: producto.nombre,
        cantidad: item.cantidad,
        subtotal: producto.precio * item.cantidad
    };
}).filter((d): d is { nombre: string; cantidad: number; subtotal: number } => d !== null);

const totalPagar = detallePedido.reduce((acum, item) => acum + item.subtotal, 0);

carrito.forEach((item) => {
    const producto = buscarProductoPorId(item.productoId);
    if (producto) {
        producto.stock -= item.cantidad;
    }
});

console.log("Detalle del pedido:", detallePedido);
console.log("Total en dolares: $" + totalPagar.toFixed(2));
console.log("Existencias actualizadas:", catalogo);