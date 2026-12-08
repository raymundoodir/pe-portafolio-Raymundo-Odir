const preciosEscolares: number[] = [1.5, 3.25, 0.75, 5.0];
console.log("Precios originales:", preciosEscolares);

preciosEscolares[1] = 2.75;
console.log("Precios actualizados:", preciosEscolares);

const departamentos: string[] = ["San Miguel", "La Union", "Morazan"];
console.log("Acceso fuera de rango (departamentos[3]):", departamentos[3]);
console.log("Ultimo departamento corregido:", departamentos[departamentos.length - 1]);