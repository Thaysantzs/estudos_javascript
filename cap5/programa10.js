import entradaDados from 'readline-sync'

let valor = Number(entradaDados.question(`\nValor R$: `));
let numeroDeParcelas = Number(entradaDados.question(`N de parcelas: `));

let valorParcela = Math.floor(valor / numeroDeParcelas);
let resto = valorParcela + (valor % numeroDeParcelas);


for(let i = 1; i <= numeroDeParcelas; i++){

    if(i == numeroDeParcelas){
        console.log(i + " parcela : R$ " + resto.toFixed(2));
        break;
    }

    console.log(i + " parcela : R$ " + valorParcela.toFixed(2));
}