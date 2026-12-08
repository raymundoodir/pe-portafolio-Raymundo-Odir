function aumentarPreciosMutando(precios: number[], aumento: number = 0.25): void {
    for (let i = 0; i < precios.length; i++) {
        precios[i] = precios[i] + aumento;
    }
}

function aumentarPreciosSinMutar(precios: number[], aumento: number = 0.25): number[] {
    return precios.map((precio) => precio + aumento);
}

const preciosBaseA: number[] = [1.0, 2.5, 4.75];
console.log("Alternativa A - antes:", preciosBaseA);
aumentarPreciosMutando(preciosBaseA);
console.log("Alternativa A - despues:", preciosBaseA);

const preciosBaseB: number[] = [1.0, 2.5, 4.75];
const preciosActualizadosB: number[] = aumentarPreciosSinMutar(preciosBaseB);
console.log("Alternativa B - original:", preciosBaseB);
console.log("Alternativa B - nuevo arreglo:", preciosActualizadosB);