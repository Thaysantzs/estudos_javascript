const frm = document.querySelector("form");
const resp = document.querySelector("h4");
const resp2 = document.querySelector("h5");

let total = 0;
let resposta = "";
let contas = 0;

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let conta = frm.inDescricao.value;
    let valor = Number(frm.inValor.value);

    contas++;
    resposta = resposta + conta + " - R$: " + valor.toFixed(2) + "\n"; // Concatenar respostas
    total = total + valor; // Somar os valores das contas do mês
    resp.innerText = `${resposta}---------------------------------------------`;
    resp2.innerText = `${contas} Conta(s) - Total R$: ${total.toFixed(2)}`;


    frm.inDescricao.value = "";
    frm.inValor.value = "";
    frm.inDescricao.focus();
})

frm.addEventListener("reset", () => {
    resp.innerText = ``;
    resp2.innerText = ``;
    resposta = ``;
    total = 0;
    contas = 0;
})