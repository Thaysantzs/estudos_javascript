const frm = document.querySelector("form");
const resp = document.querySelector("h3");

let crianca = [];

frm.addEventListener("submit", (e) => {
    e.preventDefault() // para evitar o envio do formulário

    let nome = frm.inNome.value; // obtém os dados do campo
    let idade = Number(frm.inIdade.value);

    crianca.push({nome, idade}); // adiciona dados no vetor global

    frm.reset() // limpa os campos do formulário
    frm.inNome.focus() // posiciona o cursor no campo

    // dispara um evento no botão "btListar"
    frm.btListar.dispatchEvent(new Event("click"))
})


frm.btListar.addEventListener("click", () => { // "escuta" clique em btListar
    if(crianca.length == 0){ // se tamanho do vetor é igual a 0 
        alert(`Não há crianças na lista`);
        return // retorna para o formulário
    }

    const lista = crianca.reduce((acumulador, pessoa) =>
        acumulador + pessoa.nome + " - " + pessoa.idade + " Anos\n", ""
    )

    resp.innerText = lista;
})

frm.btResumir.addEventListener("click", () => { // "escuta" clique em btResumir
    if(crianca.length == 0){ // se tamanho do vetor é igual a 0 
        alert(`Não a crianças na lista`);
        return // retorna para o formulário
    }

    const copia = [...crianca] // cria cópia do vetor crianca

    copia.sort((a, b) => a.idade - b.idade) // ordena pela idade
    let resumo = ""; // para concatenar a saida
    let aux = copia[0].idade;

    let nomes = []; // para inserir nomes de cada idade

    for(const criancas of copia){
        const {nome, idade} = criancas;
        if(idade == aux){ // se é da mesma idade de auxiliar
            nomes.push(nome); // adiciona ao vetor nomes
        }else{ // senão, monta o resumo para cada idade
            resumo += aux + " ano(s): " + nomes.length + " criança(s) - ";
            resumo += ((nomes.length / copia.length) * 100).toFixed(2) + "%\n"
            resumo += "(" + nomes.join(", ") + ")" + "\n\n";
            aux = idade; // obtém a nova idade na ordem
            nomes = [] // limpa o vetor dos nomes
            nomes.push(nome) // adiciona o primeiro da nova idade
        }
    }

    //adiciona a última criança
    resumo += aux + " ano(s): " + nomes.length + " criança(s) - ";
    resumo += ((nomes.length / copia.length) * 100).toFixed(2) + "%\n"
    resumo += "(" + nomes.join(", ") + ")" + "\n\n";

    resp.innerText = resumo // exibe resposta
})