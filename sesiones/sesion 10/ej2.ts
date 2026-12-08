const esNumeroPar = (numero: number): boolean => {
    return numero % 2 === 0;
};


const numerosLista: number[] = [1, 4, 15, 22];

numerosLista.forEach((num) => {
    if (esNumeroPar(num)) {
        console.log(`Estudiante #${num}: Es número PAR -> Pertenece al Equipo A.`);
    } else {
        console.log(`Estudiante #${num}: Es número IMPAR -> Pertenece al Equipo B.`);
    }
});