import promptSync from 'prompt-sync';
const prompt = promptSync();

function mostrarEncabezado(): void {
    console.log("==========================================");
    console.log("      SISTEMA DE REGISTRO DE VENTAS       ");
    console.log("==========================================\n");
}

function validarPrecio(entrada: string): number {
    const precio = parseFloat(entrada);
    if (isNaN(precio) || precio <= 0) {
        console.log(" Precio inválido. Se asignará $0.00 por defecto.");
        return 0;
    }
    return precio;
}


function clasificarCliente(codigo: string): string {
    switch (codigo.trim().toUpperCase()) {
        case "VIP":
            return "Cliente VIP (15% descuento)";
        case "FREC":
            return "Cliente Frecuente (10% descuento)";
        default:
            return "Cliente Regular (Sin descuento)";
    }
}

function calcularTotalVenta(precio: number, cantidad: number, tipoCliente: string): number {
    const subtotal = precio * cantidad;
    let descuento = 0;

    if (tipoCliente.includes("VIP")) {
        descuento = subtotal * 0.15;
    } else if (tipoCliente.includes("Frecuente")) {
        descuento = subtotal * 0.10;
    }

    return subtotal - descuento;
}

function mostrarResumenFinal(cliente: string, precio: number, cantidad: number, total: number): void {
    console.log("\n------------ RESUMEN DE VENTA ------------");
    console.log(`Categoría       : ${cliente}`);
    console.log(`Precio unitario : $${precio.toFixed(2)}`);
    console.log(`Cantidad        : ${cantidad}`);
    console.log(`Total a pagar   : $${total.toFixed(2)}`);
    console.log("------------------------------------------");
}

mostrarEncabezado();

const precioInput = prompt("Ingrese el precio del producto: ");
const precioValido = validarPrecio(precioInput);

const cantidadInput = Number(prompt("Ingrese la cantidad de unidades: "));
const codigoCliente = prompt("Tipo de cliente (VIP / FREC / REG): ");

const categoriaCliente = clasificarCliente(codigoCliente);
const totalPagar = calcularTotalVenta(precioValido, cantidadInput, categoriaCliente);

mostrarResumenFinal(categoriaCliente, precioValido, cantidadInput, totalPagar);