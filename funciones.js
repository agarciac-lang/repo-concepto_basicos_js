let mensaje= "Hola, este es un menaje de prueba";
let palabras= mensaje.split(",");
for(let numeral=0; numeral < palabras.length; numeral++){
    console.log("palabra ", numeral +1 , ":", palabras[numeral]);
}

function sumar(a, b){
    return a+b
}
let resultado = sumar(30, 20);
console.log("El resultado de la suma es:", resultado);

function saludar (nombre){
    console.log("Hola", nombre, "Bienvenido  a la clase de funciones, variables y constantes");

}
saludar("Hola, bienvenido a la clase de funciones, variables y constantes");