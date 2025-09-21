import entradaDados from 'readline-sync';

const saques = [];
let valor
console.log(`\n\nInforme o valor do saque ou 0 pra sair`);

do{
    valor = Number(entradaDados.question(`saque R$: `))

    if(valor == 0 || isNaN(valor)){
        break;
    }

    if(valor % 10 == 0){
        console.log(`Saque realizado com sucesso`);
    }else{
        console.log(`Error... Valor Inválido (deve ser múltiplo de 10)`);
    }

    saques.push(valor)

}while(true)

let listaSaques = "";

const saquesValidos = saques.filter(validos => (validos % 10 == 0));
saquesValidos.forEach((saques) => {listaSaques += `R$: ${saques}\n`});

const soma = saquesValidos.reduce((acumulador, i) => acumulador + i, 0);

const saquesInvalidos = saques.length - saquesValidos.length;

console.log(`${"-".repeat(40)}\n${listaSaques}${"-".repeat(40)}\nTotal: R$ ${soma}\nN de saques (saques inválidos): ${saquesInvalidos}`);

