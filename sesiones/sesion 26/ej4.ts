const notasAprobacion: number[] = [8.0, 5.5, 7.2, 9.0, 6.0, 4.8];
const notaMinima = 6.0;
let aprobadosTotal = 0;

for (const notaEstudiante of notasAprobacion) {
  if (notaEstudiante >= notaMinima) {
    aprobadosTotal++;
  }
}

console.log(`Estudiantes aprobados: ${aprobadosTotal}`);