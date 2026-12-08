const asistenciaSemanal: boolean[] = [true, true, false, true, true];
console.log("Registro completo:", asistenciaSemanal);
console.log("Lunes:", asistenciaSemanal[0]);
console.log("Miercoles:", asistenciaSemanal[2]);
console.log("Viernes:", asistenciaSemanal[4]);
console.log("Cantidad de dias:", asistenciaSemanal.length);

const municipiosCorchetes: string[] = ["Morazan", "Gotera", "Chilanga"];
const municipiosGenerico: Array<string> = ["Morazan", "Gotera", "Chilanga"];

console.log("Segundo municipio (string[]):", municipiosCorchetes[1]);
console.log("Segundo municipio (Array<string>):", municipiosGenerico[1]);