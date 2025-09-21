const situacao = (nota, media = 7) => {
    if(nota >= media){
        alert("Aprovado")
    }else{
        alert("Reprovado")
    }
}

const notaAluno = Number(prompt("Qual é sua nota: "))

situacao(notaAluno)