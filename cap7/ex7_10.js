import entrdaDados from 'readline-sync'

let altura = Number(entrdaDados.question("Altura da arvore: "));

let saida = "";
for(let i = 0; i < altura; i++){
    saida += "**";
    console.log(saida.padStart(altura + i + 1, " "));
}

let saida2 = "";

for(let i = 0; i < altura / 4; i++){
    saida2 = "||";
    console.log(saida2.padStart(altura + 1, " "));
}