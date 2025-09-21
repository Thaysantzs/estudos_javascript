import entradaDados from 'readline-sync'
console.log(`           Ano de copa do Mundo`);
console.log(`----------------------------------------`);
let count = 1;

let ano = 0;
do{
    ano = entradaDados.question(`\nDigite um ano: `);

    if(ano == 1942 || ano == 1946){
        console.log(`No ano de ${ano} não ouve copa (Segunda Guerra Mundial)\n`);
    }else if(ano >= 1930 && ano % 4 == 2){
        console.log(`\n     Ebaaa! esse ano tem copa!!`);
        console.log(`----------------------------------------\n`);
    }else{
        console.log(`\n     Esse ano não tem copa :(`);
        console.log(`----------------------------------------\n`);
    }

    count = entradaDados.question(`Digite {1} para continuar e {0} para Sair: `)
}while(count == 1)

    console.log(`\n\nFim programa..`)