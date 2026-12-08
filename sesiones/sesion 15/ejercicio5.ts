function reportarColeccion<T>(lote: T[]): string {
    return `Operacion confirmada: se procesaron ${lote.length} elementos en el lote.`;
}

const codigosBarras: string[] = ["741000123456", "741000987654"];
const descripciones: string[] = ["Agua embotellada", "Pan dulce", "Jugo natural"];
const existencias: boolean[] = [true, true, false, true];

console.log(reportarColeccion(codigosBarras));
console.log(reportarColeccion(descripciones));
console.log(reportarColeccion(existencias));