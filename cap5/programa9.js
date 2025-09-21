import entradaDados from 'readline-sync'

let produto =  entradaDados.question(`\nNome do Produto: `);
let num = Number(entradaDados.question(`N de etiquetas: `));
let saida = "";

for(let i = 1; i <= num / 2; i++){
    saida += "\n" +`${produto.padEnd(15)} ${produto}`;
}

console.log(saida);

if(num % 2 == 1){
    console.log(produto);
}