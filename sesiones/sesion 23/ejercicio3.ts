interface Taller {
    id: number;
    nombre: string;
    costo: number;
    cuposDisponibles: number;
}

interface Inscripcion {
    tallerId: number;
    cantidadParticipantes: number;
}

const talleres: Taller[] = [
    { id: 1, nombre: "TypeScript Practico", costo: 15.0, cuposDisponibles: 12 },
    { id: 2, nombre: "Linux y Redes", costo: 20.0, cuposDisponibles: 0 },
    { id: 3, nombre: "Git y GitHub", costo: 10.0, cuposDisponibles: 8 },
    { id: 4, nombre: "Bases de Datos", costo: 18.0, cuposDisponibles: 6 }
];

talleres.push({ id: 5, nombre: "Docker Basico", costo: 22.0, cuposDisponibles: 10 });

const talleresDisponibles = talleres.filter((t) => t.cuposDisponibles > 0);

function buscarTallerPorId(id: number): Taller | undefined {
    return talleres.find((t) => t.id === id);
}

const inscripciones: Inscripcion[] = [
    { tallerId: 1, cantidadParticipantes: 2 },
    { tallerId: 3, cantidadParticipantes: 3 }
];

const resumenInscripciones = inscripciones.map((insc) => {
    const taller = buscarTallerPorId(insc.tallerId);
    if (!taller) {
        return null;
    }
    return {
        taller: taller.nombre,
        participantes: insc.cantidadParticipantes,
        subtotal: taller.costo * insc.cantidadParticipantes
    };
}).filter((r): r is { taller: string; participantes: number; subtotal: number } => r !== null);

const totalGeneral = resumenInscripciones.reduce((acc, r) => acc + r.subtotal, 0);

inscripciones.forEach((insc) => {
    const taller = buscarTallerPorId(insc.tallerId);
    if (taller) {
        taller.cuposDisponibles -= insc.cantidadParticipantes;
    }
});

console.log("Resumen:", resumenInscripciones);
console.log("Total en dolares: $" + totalGeneral.toFixed(2));
console.log("Cupos restantes:", talleres);