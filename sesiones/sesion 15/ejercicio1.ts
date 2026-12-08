function obtenerPrimero<T>(elementos: T[]): T | undefined {
    return elementos[0];
}

const usuariosEnEspera: string[] = ["Sucely Gonzalez", "Dauri Sanchez", "Odir Raymundo"];
const ticketsAsignados: number[] = [101, 102, 103];

const primerUsuario: string | undefined = obtenerPrimero(usuariosEnEspera);
const primerTicket: number | undefined = obtenerPrimero(ticketsAsignados);

console.log(primerUsuario);
console.log(primerTicket);