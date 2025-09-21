const frm =  document.querySelector("form"); // obtém elementos do form
const dvNome = document.querySelector("#divNome");

frm.addEventListener("submit", (e) =>{
    e.preventDefault(); // evita envio do formulário

    const h3 = document.querySelectorAll("h3"); // recupra dados da página

    if(!h3 == 0){ 
        // senão é igual a zero executa
        for(let i = 0; i < h3.length; i++){
            dvNome.removeChild(h3[i]); // remove todos os filhos de dvNome
        }
    }

    const nome = frm.inNome.value; // obtém dados do campo "inNome"
    
    mostrarNome(nome);
    frm.inNome.focus();
    frm.reset();
})

const mostrarNome = (nome) =>{
    let vetorNomes = nome.split(" ");

    for(let i = 0; i < vetorNomes.length; i++){
        let h3 = document.createElement("h3"); // cria elemento h3
        let texto = document.createTextNode(vetorNomes[i]); // cria um texto
        h3.className = "cor-" + i; // adiciona classe em h3
        h3.appendChild(texto); 
        dvNome.appendChild(h3);
    }
}