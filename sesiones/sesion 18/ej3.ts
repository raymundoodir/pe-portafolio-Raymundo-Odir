function fibonacci(posicion: number): number {
    if (posicion < 0) {
        throw new Error("La posicion no puede ser negativa.");
    }

    if (posicion === 0) {
        return 0;
    }

    if (posicion === 1) {
        return 1;
    }

    return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

function mostrarPrimerosTerminos(cantidad: number): void {
    if (cantidad < 0) {
        throw new Error("La cantidad de terminos no puede ser negativa.");
    }

    for (let i = 0; i < cantidad; i++) {
        console.log(fibonacci(i));
    }
}

mostrarPrimerosTerminos(5);