let respuestaArreglo: (string | number)[] = [200, "OK"];
respuestaArreglo.push("extra");
respuestaArreglo = ["OK", 200];

let respuestaTupla: [number, string] = [200, "OK"];
console.log("Estado:", respuestaTupla[0], "| Mensaje:", respuestaTupla[1]);