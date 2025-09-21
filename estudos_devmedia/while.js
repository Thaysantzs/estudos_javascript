import entradaDados from 'readline-sync';

let valor_imprestimo = 3000;
let valor_juros = 0.02;
let numero_parcelas = entradaDados.question("Informe o numero de parcelas: ")

let contador = 1;

while(contador <= numero_parcelas){

    let valor_parcelas = contador * valor_juros * valor_imprestimo;

    console.log("A taxa de juros no periodo de "+contador+" mes(es) e igual a: "+valor_parcelas.toFixed(2));

    contador++
}