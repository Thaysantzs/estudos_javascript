let frm = document.querySelector("form");
let resp1 = document.querySelector("h3");
let resp2 = document.querySelector("h4");


frm.addEventListener("submit", (e) => {
    let carro = frm.inCarro.value;
    let preco = Number(frm.inPreco.value);

    let entrada = preco / 2;
    let parcela = entrada / 12;

    resp1.innerText = `Promoção: ${carro}`;
    resp2.innerText = `Entrada de R$: ${entrada.toFixed(2)}\nParcela de +12x de R${parcela.toFixed(2)}`;

    e.preventDefault();
})