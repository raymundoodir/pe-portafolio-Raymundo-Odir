
function sumarArreglo(numeros: number[]): number {
    return numeros.reduce((acc, n) => acc + n, 0);
}

function sumarConRest(...numeros: number[]): number {
    return numeros.reduce((acc, n) => acc + n, 0);
}

const totalArreglo = sumarArreglo([15, 25, 35, 25]);
const totalRest = sumarConRest(15, 25, 35, 25);

console.log("Suma pasando arreglo directo:", totalArreglo);
console.log("Suma pasando argumentos con rest:", totalRest);


const ventasExistentes: number[] = [50, 75, 125];
const totalDesdeArregloConSpread = sumarConRest(...ventasExistentes);

console.log("Suma de arreglo existente usando spread (...):", totalDesdeArregloConSpread);