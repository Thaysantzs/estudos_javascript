const frm = document.querySelector("form");
const resp = document.querySelector("h3");
const resp2 = document.querySelector("h4");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let valor = Number(frm.inValor.value);
    let troco = 0;

    if(valor < 1){
        resp.innerText = `Valor Insuficiente`;
        resp2.innerText = ` `;
    }

    if(valor >= 3){
        
        resp.innerText = `Tempo: 2h`;
        resp2.innerText = ` `;

        if(valor > 3){
            troco = valor - 3;
            resp2.innerText = `Troco R$: ${troco.toFixed(2)}`;
        }
    }else if(valor < 3 && valor >= 1.75){

        resp.innerText = `Tempo: 60 min`;
        resp2.innerText = ` `;

        if(valor < 3 && valor >= 1.76){
            troco = valor - 1.75;
            resp2.innerText = `Troco R$: ${troco.toFixed(2)}`;
        } 
    }else if(valor >= 1 && valor <= 1.74){

        resp.innerText = `Tempo: 30 min`;
        resp2.innerText = ` `;

        if(valor >= 1 && valor <= 1.74){
            troco = valor - 1;
            resp2.innerText = `Troco R$: ${troco.toFixed(2)}`;
        } 
    }

    
})