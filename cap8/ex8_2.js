const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
const resp3 = document.querySelector("#outResp3");

// adiciona um "ouvinte" ao butão
frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita o envio do formulário

    let modelo = frm.inModelo.value; // obtém os dados do formulário
    let ano = Number(frm.inAno.value);
    let preco = Number(frm.inPreco.value);

    frm.reset();

    const classificacao = classificarVeiculo(ano); // chama funções e atribui
    const entrada = calcularEntrada(preco, classificacao); // ...retorno às variáveis
    const parcela = (preco - entrada) / 10  // usa retorno da função para cálculo

    resp1.innerText = modelo + " - " + classificacao // exibe resposta
    resp2.innerText = `Entrada R$: ${entrada.toFixed(2)}`
    resp3.innerText = `10x de R$: ${parcela.toFixed(2)}`
})

const classificarVeiculo = (ano) => {
    const anoAtual = new Date().getFullYear();
    let classif

    if(ano == anoAtual){
        classif = "Novo";
    }else if(ano == anoAtual - 1 || ano == anoAtual -2){
        classif = "Seminovo";
    }else{
        classif = "Usado";
    }

    return classif // retorna a classificação
}

const calcularEntrada = (valor, classif) => {
    if(classif == "Novo"){
        valor = valor * 0.5
    }else{
        valor = valor * 0.3
    }

    return valor
}