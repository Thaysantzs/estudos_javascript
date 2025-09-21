const frm = document.querySelector("form");
const h3 = document.querySelector("h3")

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inNumero.value);
    let saida = "";

    for(let i = num; i >= 1; i--){
        saida += i + ", ";
    }

    h3.innerText = `${saida.slice(0, -2)}`; 
})