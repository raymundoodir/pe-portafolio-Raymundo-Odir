function identidad<T>(valor: T): T {
    return valor;
}

const duiEstudiante = identidad("08396636-6");
const codigoCarnet = identidad(20260715);
const estaSolvente = identidad(true);

console.log(duiEstudiante);
console.log(codigoCarnet);
console.log(estaSolvente);