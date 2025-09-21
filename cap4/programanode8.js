import entradaDados from 'readline-sync';

let numero = Number(entradaDados.question(`Digite uma centena: `));

if(numero < 100 || numero >= 1000){
    console.log(`Erro... Seu número deve ser uma centana!`);
}

let primeiro = Math.floor(numero / 100);
let sobra = numero % 100
let segundo = Math.floor(sobra / 10);
let terceiro = sobra % 10;

console.log(`O número ${numero} ao contrário é ${terceiro}${segundo}${primeiro}`);