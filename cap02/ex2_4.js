const frm = document.querySelector("form");
const resp =document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    let valor = Number(frm.inValor.value);
    let kgm = Number(frm.Gramas.value);

    let total = valor * (kgm / 1000);
    resp.innerText = `Total a pagar ${total}`;
    e.preventDefault();
})