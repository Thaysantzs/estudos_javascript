const frm = document.querySelector("form");
const imClube = document.querySelector("#imgClube");
const dvTitulo = document.querySelector("#divTitulo");

const trocarClube = () => {
    let clube; // variável que irá receber o nome do clube

    if(frm.rbBrasil.checked){ // verifica qual radioButton está selecionado
        clube = "Brasil";
    }else if(frm.rbPelotas.checked){
        clube = "Pelotas";
    }else if(frm.rbFarroupilha.checked){
        clube = "Farroupilha";
    }

    // define as classes de "divTitulo" row e cores do clube
    dvTitulo.className = `row cores-${clube}`;

    // modifica a imagem de acordo com a seleçãodo cliente
    imClube.src = `img/${clube.toLocaleLowerCase()}.png`;
    imClube.className = "img-fluid" // muda o estilo para exibir a imagem
    imClube.alt = `Simbolo do ${clube}` // modifica atributo alt

    localStorage.setItem("clube", clube) // salva no navegador a escolha do cliente
}


// associa ao evento change de cada botão do form a função trocarClube
frm.rbBrasil.addEventListener("change", trocarClube);
frm.rbPelotas.addEventListener("change", trocarClube);
frm.rbFarroupilha.addEventListener("change", trocarClube);

const verificarClube = () => {
    if(localStorage.getItem("clube")){ // se já estiver salvo em algum clube
        const clube = localStorage.getItem("clube") // obtém o nome do clube

        if(clube == "Brasil"){ // conforme o clube, marca checked
            frm.rbBrasil.checked = true;
        }else if(clube == "Pelotas"){
            frm.rbPelotas.checked = true;
        }else if(clube == "Farroupilha"){
            frm.rbFarroupilhas.checked = true;
        }
        trocarClube() // chama function que troca imagem e cores
    }
}

window.addEventListener("load", verificarClube)