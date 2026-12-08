type ItemFerreteria = [string, string, number, number];

const inventarioFerreteria: ItemFerreteria[] = [
    ["FER-001", "Martillo de unas", 8.5, 12],
    ["FER-002", "Destornillador plano", 3.25, 25],
    ["FER-003", "Cinta metrica 5m", 5.0, 15],
    ["FER-004", "Alicate universal", 6.75, 10]
];

let valorTotalRetenido = 0;

for (const item of inventarioFerreteria) {
    const subtotalItem = item[2] * item[3];
    valorTotalRetenido += subtotalItem;
    console.log(`${item[0]} - ${item[1]} | Stock: ${item[3]} | Subtotal: $${subtotalItem.toFixed(2)}`);
}

console.log("Valor monetario total retenido en stock: $" + valorTotalRetenido.toFixed(2));