import entradaDados from 'readline-sync';

console.log("\nConversor de Celsius para Kelvin.");

let C = entradaDados.question("\nDigite uma temperatura em Celsius: ");
let K = Number(C) + 273.15;

console.log("\n"+C+" Graus celsius é igual a "+K+" Kelvins");