function mostrarBienvenidaEvento(nombreParticipante: string): void {
    console.log("========================================");
    console.log("   BIENVENIDO AL CONGRESO DE SOFTWARE   ");
    console.log("========================================");
    console.log(`Participante: ${nombreParticipante}`);
    console.log("Muchas gracias por asistir y formar parte de este evento.\n");
}

// Llamadas con tres participantes diferentes
mostrarBienvenidaEvento("Ilsia Beraliz");
mostrarBienvenidaEvento("Odir Raymundo");
mostrarBienvenidaEvento("Sucely Elizabeth");