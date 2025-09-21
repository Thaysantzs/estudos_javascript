import entradaDados from 'readline-sync'; // importando entrada de dados

let clientes = []; // vetor clientes
console.log(`Informe os clientes em ordem de chegada ou 'Fim' no nome para sair`);

do{ // método Do...while
    let nome = entradaDados.question(`\nNome: `); // entrada

    if(nome.toLocaleLowerCase() == "fim"){ // se nome for igual a "fim" pare!
        break;
    }

    let idade = Number(entradaDados.question(`Idade: `));

    clientes.push({nome, idade}); // adicona elementos no vetor array

    console.log(`Ok! Cliente inserido na fila...`);
}while(true)

let listaPreferencial = ""; // concatena string
const preferencial = clientes.filter(cliente => (cliente.idade >= 60)); // funcão filter() cria um vetor com as seguintes caracteristicas
preferencial.forEach((idoso, i) => {listaPreferencial += `${i + 1} - ${idoso.nome}\n`}) // funcao forEach() faz a concatenacão

console.log(`\n\nFila Preferencial\n${"-".repeat(40)}\n${listaPreferencial}`)

let listaNormal = "";
const filaNormal = clientes.filter(cliente => (cliente.idade <= 59));
filaNormal.forEach((jovem, i) => {listaNormal += `${i + 1} - ${jovem.nome}\n`})

console.log(`\n\nFila Normal\n${"-".repeat(40)}\n${listaNormal}`)
