let notas = [6, 7, 6, 8, 5];

let soma_notas = 0;
let quantidade_notas = notas.length;

for(let contador = 0; contador < quantidade_notas; contador++){

    soma_notas = soma_notas + notas[contador];
}

let media = soma_notas / quantidade_notas;

if(media >= 6){
    console.log("Aprovado " + media);
}else{
    console.log("Reprovado " + media);
}