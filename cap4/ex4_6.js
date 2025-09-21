const frm = document.querySelector("form");
const resp = document.querySelector("#outResp1");

frm.addEventListener("submit", (e) => {
    let numero = Number(frm.inNumero.value);
    numero % 2 == 0 ? resp.innerText = `Par` : resp.innerText = `Ímpar`;
    
    e.preventDefault();
})