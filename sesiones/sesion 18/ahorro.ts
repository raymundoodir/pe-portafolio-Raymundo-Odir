function ahorroAcumulado(dias: number): number {
    if (dias < 0) {
        throw new Error("La cantidad de dias no puede ser negativa.");
    }

    if (dias === 0) {
        return 0;
    }

    return dias + ahorroAcumulado(dias - 1);
}

console.log(ahorroAcumulado(5));