interface SolicitudPrestamo {
    id: number;
    estudiante: string;
    libro: string;
    categoria: string;
}

const solicitudes: SolicitudPrestamo[] = [
    { id: 101, estudiante: "Sucely González", libro: "Clean Code", categoria: "Tecnologia" },
    { id: 102, estudiante: "Karla Cruz", libro: "Calculo Diferencial", categoria: "Matematicas" },
    { id: 103, estudiante: "Odir Raymundo", libro: "Redes de Computadoras", categoria: "Tecnologia" }
];

console.log("Solicitudes iniciales:", solicitudes);

solicitudes.push({ id: 104, estudiante: "Xavier", libro: "Fisica Universitaria", categoria: "Ciencias" });
solicitudes.unshift({ id: 105, estudiante: "Diego", libro: "Arquitectura de Software", categoria: "Tecnologia" });

console.log("Orden antes de atender:", solicitudes);

const atendida = solicitudes.shift();
if (atendida) {
    console.log(`Atendida: ${atendida.estudiante} - ${atendida.libro}`);
} else {
    console.log("No hay solicitudes pendientes para atender.");
}

function buscarPorId(idBuscado: number): void {
    const encontrada = solicitudes.find((s) => s.id === idBuscado);
    if (encontrada) {
        console.log("Solicitud encontrada:", encontrada);
    } else {
        console.log(`No existe solicitud pendiente con ID ${idBuscado}.`);
    }
}

buscarPorId(101);
buscarPorId(999);

const pendientesTecnologia = solicitudes.filter((s) => s.categoria === "Tecnologia");
console.log("Pendientes de Tecnologia:", pendientesTecnologia);

const cantidadAntesFiltro = solicitudes.length;
console.log("Solicitudes pendientes finales:", solicitudes);
console.log("Cantidad de solicitudes pendientes:", solicitudes.length);
console.log("Cantidad antes del filtro:", cantidadAntesFiltro, "| Cantidad despues del filtro:", solicitudes.length);