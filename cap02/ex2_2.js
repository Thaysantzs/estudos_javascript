let frm = document.querySelector("form");
let resp = document.querySelector("h3");

frm.addEventListener("submit", (e) =>{
    let nome = frm.inNome.value;
    let duracao = Number(frm.inDuracao.value);

    let horas = Math.floor(duracao / 60);
    let min = duracao % 60;

    resp.innerText = `${nome}\n${horas.toFixed(0)} horas ${min} min`
    e.preventDefault()
})