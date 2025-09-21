const frm = document.querySelector("form");
const resp = document.querySelector("h3");

let clubes = [];

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita o envio do formulário

    let time = frm.inNome.value; // Obtém dados do campo
    clubes.push(time); // adiciona ao inicio do vetor

    frm.reset(); // Limpa campos do formulário
    frm.inNome.focus();

    frm.btListar.dispatchEvent(new Event("click")) // dispara um evento no botão Listar
})


frm.btListar.addEventListener("click", () => {
    if(clubes.length == 0){
        alert(`Error...Não há clubes cadastrados`);
    }

    let lista = "";

    clubes.forEach((clube) => {lista += `${clube}\n`});

    resp.innerText = lista;
})


frm.btMostrar.addEventListener("click", () => {
    if(clubes.length == 0){
        alert(`Error...Não há jogos previstos na tabela`);
    }

    let lista = "";

    if(clubes.length % 2 != 0){
        resp.innerText = ""
    }else{
        const timesReverse = [...clubes]
        timesReverse.reverse();

        for(let i = 0; i < clubes.length / 2; i++){
            lista += clubes[i] + "  [ ] VS [ ]  " + timesReverse[i] + "\n";
        }

        resp.innerText = lista;
    }
})