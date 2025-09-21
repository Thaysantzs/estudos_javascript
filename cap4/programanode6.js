import entradaDados from 'readline-sync';

console.log(`\n-------------- Clube de Pesca --------------`)

let quantidadePessoas = Number(entradaDados.question(`Numero de ingressos: `));
let quantidadePeixes = Number(entradaDados.question(`Numero de peixes: `));
let ingressos = 0;
let soma = 0;
let peixes = 0;

if(quantidadePessoas == quantidadePeixes){
    ingressos = quantidadePessoas * 20;
    console.log(`O valor a se pagar é: R$:${ingressos.toFixed(2)}`);
    console.log(`\n-------------------------------------------\n`)
}else if(quantidadePessoas < quantidadePeixes){

    ingressos = quantidadePessoas * 20;
    peixes = quantidadePeixes - quantidadePessoas;

    soma = (20 * quantidadePessoas) + (peixes * 12);

    console.log(`O valor a se pagar é: R$:${soma.toFixed(2)}`);
    console.log(`---------------------------------------------\n`)

}