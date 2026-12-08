function contarCaracteres(texto: string): number {
    if (texto === "") {
        return 0;
    }

    return 1 + contarCaracteres(texto.slice(1));
}

console.log(contarCaracteres("UNIVO2026"));