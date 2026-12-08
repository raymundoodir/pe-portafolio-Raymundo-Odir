function invertirColeccion<T>(elementos: T[]): T[] {
    return [...elementos].reverse();
}

const codigosDespacho: string[] = ["DSP-001", "DSP-002", "DSP-003"];
const montosFactura: number[] = [45.5, 120.0, 89.75];

const codigosInvertidos: string[] = invertirColeccion(codigosDespacho);
const montosInvertidos: number[] = invertirColeccion(montosFactura);

console.log(codigosDespacho);
console.log(codigosInvertidos);
console.log(montosFactura);
console.log(montosInvertidos);