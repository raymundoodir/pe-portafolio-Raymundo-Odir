const ventasCafeteria: number[] = [3.5, 2.25, 4.0, 1.75, 5.5];
let totalRecaudado = 0;

for (const importeVenta of ventasCafeteria) {
  totalRecaudado += importeVenta;
}

console.log(`Total recaudado: $${totalRecaudado.toFixed(2)}`);