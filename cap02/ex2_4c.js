const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    let nome = frm.inProduto.value;
    let preco = Number(frm.inPreco.value);

    let desconto = preco / 2;
    let total = preco * 3 - desconto;

    resp.innerText = `${nome} - Promoção: Leve 3 por ${total.toFixed(2)}\n\nO 3 produto custa apenas R$: ${desconto}`;
    e.preventDefault();
})