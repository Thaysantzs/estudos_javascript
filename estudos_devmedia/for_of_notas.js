let notas_alunos = [
    {id: 1, nome:"Carlos", media: 6},
    {id: 2, nome:"Marcos", media: 9},
    {id: 3, nome:"Rafaela", media: 6},
    {id: 4, nome:"Lorrane", media: 8},
    {id: 5, nome:"Cibele", media: 4},
    {id: 6, nome:"Thiago", media: 3},
];

for(let notas of notas_alunos){

    let media = notas.media;
    let nome = notas.nome;
    
    if(media >= 7){
        console.log("Nome: "+nome+" - Media "+media);
        console.log("Aprovado")
        console.log("\n")
    }else if(media >= 6 && media < 7){
        console.log("Nome: "+nome+" - Media "+media);
        console.log("Recuperacao")
        console.log("\n")
    }else{
        console.log("Nome: "+nome+" - Media "+media);
        console.log("Reprovado")
        console.log("\n")
    }
}