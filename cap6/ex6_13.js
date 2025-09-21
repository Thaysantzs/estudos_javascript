 const frm = document.querySelector("form");
 const resp = document.querySelector("h3");

 let candidatos = [];

 // adiciona um "ouvinte" ao elemento 
 frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita o envio do formulário

    let nome = frm.inNome.value // obtém dados do campo inNome
    let num = Number(frm.inNumero.value)// obtém dados do campo inNumero

    candidatos.push({nome, num}) // adiciona dados ao vetor

    frm.reset(); // limpa os campos do fomulário
    frm.inNome.focus(); // seleciona o campo do cursor

    // adiciona um "ouvinte" ao elemento btListar
    frm.btListar.dispatchEvent(new Event("click"))
 })


// adiciona um "ouvinte" ao elemento btListar
 frm.btListar.addEventListener("click", () => {

    if(candidatos.length == 0){ // se array for igual a zero
        alert("Não há cadidatos na lista");
        return;
    }

    // função reduce para concatenar as strings
    const lista = candidatos.reduce((acumulador, candidato) => acumulador += 
        candidato.nome + " - " + candidato.num + "\n", "");

    resp.innerText = `${"-".repeat(40)}\n${lista}`;
 })


 // adiciona um "ouvinte" ao elemento btAprovados
 frm.btAprovados.addEventListener("click", () => {

    if(candidatos.length == 0){ // se array for igual a zero
        alert("Não há cadidatos na lista");
        return;
    }

    let pontos = Number(prompt("Digite o mínimo de acertos para aprovação"))

    const listaAprovados = candidatos.filter( i => (i.num >= pontos))

    let saida = "";

    for(aprovados of listaAprovados){
        saida += aprovados.nome + "  -- " + aprovados.num + "\n"
    }

    resp.innerText = `${"-".repeat(40)}\n${saida}`
 })


