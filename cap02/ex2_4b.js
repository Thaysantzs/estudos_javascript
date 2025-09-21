const frm = document.querySelector("form");
const resp = document.querySelector("h3");


frm.addEventListener("submit", (e) => {
    let preco = Number(frm.inValor.value);
    let tempo = Number(frm.inTempo.value);

    let usoCliente = tempo / 15;
    let total = usoCliente * preco;

    resp.innerText = `Valor a pagar R$: ${total.toFixed(2)}`;
    e.preventDefault()
})