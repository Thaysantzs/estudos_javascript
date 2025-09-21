const frm = document.querySelector("form");
const resp = document.querySelector("h4");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inQuantidade.value);
    let anos = Number(frm.inNumero.value);
    let saida = "";

    for(let i = 1; i <= anos; i++){
        num = num * 2;
        saida += i + " ano : " + num + " Chinchilas" + "\n";
    }
    resp.innerText = `${saida}`;
})