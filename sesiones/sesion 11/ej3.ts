function registrarEstudiante(
    nombre: string,
    carrera: string = "Ingeniería en Desarrollo de Software"
): string {
    return `Registro completado -> Estudiante: ${nombre} | Carrera: ${carrera}`;
}

console.log(registrarEstudiante("Sucely Gonzalez"));

console.log(registrarEstudiante("Odir", "Licenciatura en Ciencias Jurídicas"));