const frm = document.querySelector("form");
const resp = document.querySelector("h3");


frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let nome = frm.inNome.value.trim();
    let idade = Number(frm.inIdade.value);

    resp.innerText = nome + "\n" + retornarTracos(nome) + "\n" + "Categoria: " + categorizarAluno(idade);
})


function retornarTracos(nome){
    let saida = nome.toUpperCase().replace(/[A-Z]/g, "-");
    return saida;
}

function categorizarAluno(idade){
    let categoria = "";

    if(idade <= 12){
        categoria = "Infantil";
    }else if(idade >= 13 && idade <=18){
        categoria = "Juvenil";
    }else if(idade > 18){
        categoria = "Adulto";
    }

    return categoria;
}