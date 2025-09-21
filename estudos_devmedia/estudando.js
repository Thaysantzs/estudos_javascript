import entradaDados from 'readline-sync';

console.log("\n\nBem-Vindo a Calculadora\n\n")

var numero1 = entradaDados.question("Digite um numero para ser feita as 4 operacoes basicas da matematica: ");

var numero2 = entradaDados.question("Digite outro numero para ser feita as 4 operacoes basicas da matematica: ");

var soma = Number(numero1) + Number(numero2);

var multiplicacao = numero1 * numero2;

var divisao = numero1 / numero2 ;

var subtracao = numero1 - numero2;

console.log("\n\nEssas são as operacoes basicas da matematica com o numero "+numero1+" e "+numero2);
console.log("\n\n A soma entre o numero "+numero1+" e "+numero2+" e "+soma);
console.log("\n\n A multiplicacao entre o numero "+numero1+" e "+numero2+" e "+multiplicacao);
console.log("\n\n A divisao entre o numero "+numero1+" e "+numero2+" e "+divisao);
console.log("\n\n A subtracao entre o numero "+numero1+" e "+numero2+" e "+subtracao);
 