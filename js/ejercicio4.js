let precio = parseFloat(prompt("Ingrese el precio por escritorio:"));
let cantidad = parseInt(prompt("Ingrese la cantidad de escritorios:"));

let porcentaje = cantidad < 5 ? 0.10 : (cantidad < 10 ? 0.20 : 0.40);

let descuento = precio * cantidad * porcentaje;
let total = precio * cantidad - descuento; 
document.write("Descuento: $" + descuento + "<br>");
document.write("Total a pagar: $" + total);