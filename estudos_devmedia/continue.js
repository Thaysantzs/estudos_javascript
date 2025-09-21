let alunos = [
    {id: 1, nome:"Julia", media: 8},
    {id: 2, nome:"Rafael", media:5},
    {id: 3, nome:"Ana", media:9},
    {id: 4, nome:"Paula", media:7},
    {id: 5, nome:"Renato", media:6}
];

let contador = 0;

while(contador < alunos.length){

    let aluno = alunos[contador];

    contador++;

    if(aluno.media < 6){
        continue;
    }

    console.log("\nId: "+aluno.id);
    console.log("Nome: "+aluno.nome);
    console.log("Media: "+aluno.media);
    console.log("\n");
}