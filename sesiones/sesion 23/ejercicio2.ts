interface Paciente {
    id: number;
    nombre: string;
    motivoConsulta: string;
}

const colaPacientes: Paciente[] = [
    { id: 1, nombre: "Ana Lopez", motivoConsulta: "Chequeo general" },
    { id: 2, nombre: "Carlos Perez", motivoConsulta: "Dolor de cabeza" },
    { id: 3, nombre: "Maria Torres", motivoConsulta: "Alergia" },
    { id: 4, nombre: "Jose Rivas", motivoConsulta: "Control de presion" }
];

colaPacientes.push({ id: 5, nombre: "Elena Cruz", motivoConsulta: "Revision dental" });
colaPacientes.unshift({ id: 6, nombre: "Luis Gomez", motivoConsulta: "Emergencia respiratoria" });

const atendido = colaPacientes.shift();
if (atendido) {
    console.log("Llamado a consultorio:", atendido.nombre);
}

const cancelado = colaPacientes.pop();
if (cancelado) {
    console.log("Turno cancelado:", cancelado.nombre);
}

colaPacientes.splice(1, 0, { id: 7, nombre: "Sofia Mena", motivoConsulta: "Atencion preferencial" });
colaPacientes.splice(2, 1);

const proximosDos = colaPacientes.slice(0, 2);

console.log("Proximos dos pacientes:", proximosDos);
console.log("Cola completa original:", colaPacientes);