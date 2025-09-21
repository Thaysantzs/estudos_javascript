import entradaDados from 'readline-sync';

let notas = [];
console.log(`\nInforme os alunos. Após, digite 'Fim' no nome para sair`);

do{
    let nome = entradaDados.question(`Nome: `);

    if(nome.toLocaleLowerCase() == 'fim'){
        break;
    }

    let nota = entradaDados.question(`Nota: `);

    notas.push({nome, nota});

    console.log(`\nOk! Aluno(a) Cadastrado(a)...\n`);

}while(true)

const alunos = notas.filter((aluno) => (aluno.nota >= 7))

if(alunos == 0){
    console.log(`\n${"-".repeat(40)}\n\nNão há alunos em destaque na turma`);
}else{
    const maiorNota = notas.reduce((a,b) => Math.max(a, b.nota), 0)

    console.log(`${"-".repeat(40)}\nMaior Nota: ${maiorNota}\n`)

    for(const destaque of alunos){
        console.log(`- ${destaque.nome}`)
    }
}