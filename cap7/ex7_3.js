const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fruta = frm.inNome.value

    let saida = "";

    for(let i = fruta.length; i >= 0; i--){
        saida += fruta.charAt(i);
    }

    resp.innerText = saida
})