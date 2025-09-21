const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let velocidade = Number(frm.inPermitido.value);
    let condutor = Number(frm.inCondutor.value);

    let multa = velocidade + (velocidade * 0.2);

    if(condutor > velocidade && condutor <= multa){
        resp.innerText = `Situação: Multa Leve`
    } else if(condutor > multa){
        resp.innerText = `Situação: Multa Grave`
    }else if(condutor <= velocidade){
        resp.innerText = `Sem multa`
    }
})