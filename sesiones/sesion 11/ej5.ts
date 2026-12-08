function configurarBusqueda(textoBusqueda: string, maxResultados: number = 5): void {
    console.log(
        `Buscando cursos relacionados con "${textoBusqueda}" — Máximo de resultados a mostrar: ${maxResultados}.`
    );
}

// Prueba 1: Limite predeterminado (5)
configurarBusqueda("Programacion Estructurada");

// Prueba 2: Limite personalizado (10)
configurarBusqueda("Bases de Datos", 10);