const frm = document.querySelector("form");
const resp = document.querySelector("h4");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inNumero.value);
    let saida = "";

    for(let i = 1; i <= num; i ++){
        if(i % 2 == 0){
            saida += "_"
        }else{
            saida += "*"
        }
    }

    resp.innerText = `${saida}`
})