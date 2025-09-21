const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let nome = frm.inNome.value.trim();

    if(validarNome(nome) == false){
        alert("Nome incompleto");
        return;
    }

    resp.innerText = "Senha Inicial: " + obterSobreNome(nome) + contarVogais(nome);
})


function validarNome(nome){
    let count = false;

    for(let i = 0; i < nome.length; i++){
        if(nome.at(i) == " "){
            count = true;
        }
    }

    return count;
}

function obterSobreNome(nome){
    let ultimoNome = nome.substr(nome.lastIndexOf(" "))
    return ultimoNome.toLowerCase();
}

function contarVogais(nome){
    let count = 0;

    for(let i = 0; i < nome.length; i++){
        if(nome.at(i) == "a" || nome.at(i) == "e" || nome.at(i) == "i" || nome.at(i) == "o" || nome.at(i) =="u"){
            count++;
        }
    }
    count = count < 10 ? "0" + count : count;
    return count;
}