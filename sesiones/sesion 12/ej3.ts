function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
    console.log(`\nEstudiante: ${nombre}`);

    if (telefonos.length === 0) {
        console.log("  - Sin numeros telefonicos registrados.");
        return;
    }

    telefonos.forEach((telefono, indice) => {
        console.log(`  ${indice + 1}. ${telefono}`);
    });
}

// Pruebas con uno, dos y tres numeros
registrarTelefonos("Sucely Gonzalez", "7738-2198");
registrarTelefonos("Odir Raymundo", "6040-6664", "2121-2828");
registrarTelefonos("Dauri Sanchez", "8482-5555","3030-3030", "5125-0001");