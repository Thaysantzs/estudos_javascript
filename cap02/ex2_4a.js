const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    let nome = frm.inRemedio.value;
    let preco = Number(frm.inPreco.value);
    let desconto = Math.floor(preco) * 2;

    resp.innerText = `Promoção ${nome}\n\nLeve 2 por apenas R$: ${desconto.toFixed(2)}`;
    e.preventDefault();
})