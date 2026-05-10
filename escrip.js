// EJERCICIO 5
let base = 10;
let altura = 5;

let area = base * altura;

document.getElementById("resultado5").innerHTML =
"Base: 10 <br>" +
"Altura: 5 <br>" +
"<strong>Resultado:</strong> Área = " + area;


// EJERCICIO 6
let celsius = 25;

let fahrenheit = (celsius * 9/5) + 32;

document.getElementById("resultado6").innerHTML =
"Temperatura en Celsius: 25°C <br>" +
"<strong>Resultado:</strong> " + fahrenheit + "°F";


// EJERCICIO 7
let precio = 100;
let descuento = 20;

let totalDescuento = precio * descuento / 100;

let precioFinal = precio - totalDescuento;

document.getElementById("resultado7").innerHTML =
"Precio original: S/100 <br>" +
"Descuento: 20% <br>" +
"<strong>Resultado:</strong> Precio final = S/" + precioFinal;


// EJERCICIO 8
let tabla = "";

for(let i=1; i<=10; i++){

tabla += "7 x " + i + " = " + (7*i) + "<br>";

}

document.getElementById("resultado8").innerHTML = tabla;


// EJERCICIO 9
let lista = [4,7,10,13,16,21];

let contador = 0;

for(let i=0; i<lista.length; i++){

if(lista[i] % 2 == 0){

contador++;

}

}

document.getElementById("resultado9").innerHTML =
"Lista: 4, 7, 10, 13, 16, 21 <br>" +
"<strong>Resultado:</strong> Hay " + contador + " números pares";


// EJERCICIO 10
let promedioFinal = 17;

let nivel = "";

if(promedioFinal < 11){

nivel = "Bajo";

}
else if(promedioFinal <= 14){

nivel = "Regular";

}
else if(promedioFinal <= 17){

nivel = "Bueno";

}
else{

nivel = "Excelente";

}

document.getElementById("resultado10").innerHTML =
"Promedio del estudiante: 17 <br>" +
"<strong>Resultado:</strong> Nivel = " + nivel;