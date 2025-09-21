const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let fruta = frm.inFruta.value;
    let num = Number(frm.inNumero.value);
    let saida = "";

    for(let i = 1; i <= num; i++){
        saida += fruta + "*";
    }

    resp.innerText = `${saida.slice(0, -1)}`
})