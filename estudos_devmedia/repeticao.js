import entradaDados from 'readline-sync';

let valor_produto = 500;

let numero_parcelas = entradaDados.question("Informe o numero de parcelas: ");

for(let contador = 1; contador <= numero_parcelas; contador++){
    
    let valor_parcela = valor_produto / contador;
    console.log("N de parcelas: "+contador+" - Valor da parcela: "+valor_parcela.toFixed(2));
};