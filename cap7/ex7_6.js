const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();
    const senha = frm.inNome.value;
    const erros = [];

    frm.reset();
    frm.inNome.focus();

    // verifica se o tamanho da senha é válido
    if(senha.length < 8 || senha.length > 15){
        erros.push("possuir entre 8 a 15 caracteres")
    }

    // verifica se não possui números
    if(senha.match(/[0-9]/g) == null){
        erros.push("possuir números (no mínimo '1')")
    }

    // verifica se não possui letras minúsculas
    if(!senha.match(/[a-z]/g)){
        erros.push("possuir letras mínusculas (no mínimo '1')")
    }

    // verifica se não possui letras maiúsculas ou se possui apenas '1'
    if(!senha.match(/[A-Z]/g)){
        erros.push("possuir letras maiúsculas (no mínimo '2')")
    }

    // verifica se não possui simbolos ou '_'
    if(!senha.match(/\[\w|_]/g)){
        erros.push("possuir simbolo no (no mínimo '1')")
    }

    // verifica se o vetor está vazio (se sim então não há erros)
    if(erros.length == 0){
        resp.innerText = `Ok! Senha Válida`
    }else{
        resp.innerText = `Error...Senha Inválida\n\nA senha deve ${erros.join(" - ")}`
    }
})