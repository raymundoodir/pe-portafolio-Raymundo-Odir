const titulosBiblioteca: string[] = [
  "El Principito",
  "El Túnel",
  "Cien Años de Soledad",
  "1984"
];

console.log("--- Con for tradicional ---");
for (let iLibro = 0; iLibro < titulosBiblioteca.length; iLibro++) {
  console.log(`${iLibro + 1}: ${titulosBiblioteca[iLibro]}`);
}

console.log("--- Con for...of ---");
for (const tituloActual of titulosBiblioteca) {
  console.log(tituloActual);
}

console.log("--- Con forEach() ---");
titulosBiblioteca.forEach((libroItem) => {
  console.log(libroItem);
});