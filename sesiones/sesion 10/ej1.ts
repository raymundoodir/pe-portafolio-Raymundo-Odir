function calcularAreaRectangulo(largo: number, ancho: number): number {
    return largo * ancho;
}


const areaSala: number = calcularAreaRectangulo(5.5, 4);
const areaHabitacion: number = calcularAreaRectangulo(3.2, 3.5);

console.log(`El área de la sala (5.5m x 4m) es de ${areaSala} m² de piso cerámico.`);
console.log(`El área de la habitación (3.2m x 3.5m) es de ${areaHabitacion} m² de piso cerámico.`);