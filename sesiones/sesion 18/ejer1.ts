function factorial(n: number): number {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("El numero debe ser un entero mayor o igual a cero.");
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(4));