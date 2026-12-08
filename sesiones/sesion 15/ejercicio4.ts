function conservaDatoAny(dato: any): any {
    return dato;
}

function conservaDatoGenerico<T>(dato: T): T {
    return dato;
}

const textoAny = conservaDatoAny("San Miguel");
const numeroAny = conservaDatoAny(500);
const booleanoAny = conservaDatoAny(false);

const textoGen = conservaDatoGenerico("San Miguel");
const numeroGen = conservaDatoGenerico(500);
const booleanoGen = conservaDatoGenerico(false);

console.log(textoAny.toFixed(2));
console.log(numeroAny.toUpperCase());
console.log(booleanoAny.length);