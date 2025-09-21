const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let nome = frm.inFrase.value.toUpperCase();
    let verificaPolindromo = nome.replace(/\s/g, "");

    let saida = "";

    for(let i = verificaPolindromo.length - 1; i >= 0; i--){
        saida += verificaPolindromo[i];
    }

    if(verificaPolindromo === saida){
        resp.innerText = "A palavra " + nome + " é um políndromo";
    }else{
        resp.innerText = "A palavra " + nome + " não é um políndromo";
    }
})