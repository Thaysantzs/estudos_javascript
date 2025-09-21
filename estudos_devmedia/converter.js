import entradaDados from 'readline-sync';

let mi = entradaDados.question("Digite a distancia que voce deseja converter: ");

let km = mi / 0.62137 ;

console.log(mi+" mi equivale a "+km);



