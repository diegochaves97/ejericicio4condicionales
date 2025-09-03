let estatura = parseFloat(prompt("Ingrese su estatura en cm:"));
let velocidad = parseFloat(prompt("Ingrese su velocidad en m/s:"));
let edad = parseInt(prompt("Ingrese su edad:"));

if (estatura > 170 && velocidad >= 100) { document.write ("Entra en el equipo");
if (edad < 18) {document.write ("Serás asignado a las divisiones menores.");
} else { document.write("Serás asignado al equipo de mayores.");
}
} else {document.write("No cumple con los requisitos");
}