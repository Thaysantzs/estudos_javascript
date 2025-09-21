const frm = document.querySelector("form");
const resp = document.querySelector("h3");


frm.addEventListener("submit", (e) => {

    let raiz = Number(frm.inRaiz.value);
    let soma = Math.sqrt(raiz);

    if(Number.isInteger(soma)){
        resp.innerText = `Raiz: ${soma}`;
    }else{
        resp.innerText = `Não ha raiz exata para o numero ${raiz}`;
    }

    e.preventDefault();
})