const imClube = document.querySelector("#imgClube");
const dvTitulo = document.querySelector("#divTitulo");
const resp = document.querySelector("pre");

const trocarClube = () => {
    const clubes = ["Brasil", "Pelotas", "Farroupilha"] // vetor com a lista de clubes

    let selecao

    for(let i = 0; i < inRadios.length; i++){ // percorre os inRadios para verificar qual está selecionado
        if(inRadios[i].checked){
            selecao = i; // se selecionado, armazena índice do radio selecionado
            break;
        }
    }

    if(selecao <= 2){  // seleção <= 2, então torce por algum clube
        dvTitulo.className = `row cores-${clubes[selecao]}`; // modifica a cor
        // muda a apropriedade src com a imagem do clube selecionado
        imClube.src = `img/${clubes[selecao].toLocaleLowerCase()}.png`;
        imClube.className = "img-fluid"; // muda estilo para exibir imagem
        imClube.alt = `Simbolo do ${clubes[selecao]}`; // texto alternarivo
        localStorage.setItem("clube", clubes[selecao]) // salva nome do clube
    }else{ // else (selecionou "nenhum")
        dvTitulo.className = `row` // tira a classe de cor de dvTitulo
        imClube.className = "d-none" // oculta a imagem
        imClube.alt = "" // limpa texto alternativo
        localStorage.removeItem("clube") // remove variáveldo localStorage
    }
}

const visitas = (x) =>{
    if(!localStorage.getItem("visitas")){ // se locaStorage não tiver dados salvos
        // mensagem de Bem-Vindo será exibida
        resp.innerText = "Muito Bem-Vindo!! essa é sua primeira visita ao nosso site.";
        x = "1"; // a string "1" será adicionada ao x
        localStorage.setItem("visitas", x); // salvando dados em localStorage
    }
    // se o if acima não for atendido

    x = localStorage.getItem("visitas") // x obtém número de vezes adicionado em localStorage

    x = Number(x) + 1; // x é acrescentado + 1
    x.toString(); // x se torna uma string

    localStorage.setItem("visitas", x); // salva valor em localStorage
    // exibe comunicado
    resp.innerText = `Que bom que você voltou! Esta é sua visita de número ${x} ao nosso site`;

}

const inRadios = document.querySelectorAll("input") // captura tags input da página

// associa ao evento change de cada botão do form a função trocarClube
for(const inRadio of inRadios){
    inRadio.addEventListener("change", trocarClube);
}

const verificarClube = () => {
    if(localStorage.getItem("clube")){ // se já estiver salvo em algum clube
        const clube = localStorage.getItem("clube") // obtém o nome do clube

        if(clube == "Brasil"){ // conforme o clube, marca checked
            inRadios[0].checked = true;
        }else if(clube == "Pelotas"){
            inRadios[1].checked = true;
        }else if(clube == "Farroupilha"){
            inRadios[2].checked = true;
        }
        trocarClube() // chama function que troca imagem e cores
    }
}

window.addEventListener("load", verificarClube)
window.addEventListener("load", visitas)