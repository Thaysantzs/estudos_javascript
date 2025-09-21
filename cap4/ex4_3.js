const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let horas = Number(frm.inHora.value);
    let soma = horas + 5;

    if(soma >= 24){
        soma = soma - 24;
        resp.innerText = `Hora na França: ${soma.toFixed(2)}`;
    }else{
        resp.innerText = `Hora na França: ${soma.toFixed(2)}`;
    }
})