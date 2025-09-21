const frm = document.querySelector("form");
const resp = document.querySelector("pre");

frm.addEventListener("submit", (e) =>{
    e.preventDefault(); // evita envio do formulário

    const produto = frm.inProduto.value; // obtém dados do campo inProduto

    if(verItemExistente(produto)){ // se produto já existir na lista
        alert(produto + " já foi adicionado."); // alerta que produto já está cadastrado
        frm.inProduto.focus();
        frm.reset();
        return;
    }

    if(localStorage.getItem("produtoSalvo")){ // se possuir dados em localStorage
        // obtém dados de localStorage e adiciona em vetor + ";"
        const produtoSalvo = localStorage.getItem("produtoSalvo") + ";" + produto;
        // salva dados em localStorage
        localStorage.setItem("produtoSalvo", produtoSalvo) + produto;
    }else{ // senão possuir dados em localStorage
        localStorage.setItem("produtoSalvo", produto);
    }

    mostrarLista();
    frm.inProduto.focus();
    frm.reset();
})

const verItemExistente = (produto) =>{
    if(localStorage.getItem("produtoSalvo")){ // se ouver dados no localStorage
        const produtoSalvo = localStorage.getItem("produtoSalvo").split(";");
        return produtoSalvo.includes(produto);
    }else{
        return false;
    }
}

const mostrarLista = () =>{
    if(!localStorage.getItem("produtoSalvo")){ // senão, ouver dados em localStorage
        resp.innerText = `Não há produtos cadastrados.\n-------------------------------------------------`;
        return;
    }

    // obtém os dados em localStorage e atribui ao vetor através da ocorrência do ";"
    const produtoSalvo = localStorage.getItem("produtoSalvo").split(";");
    produtoSalvo.sort() // deixa o vetor em ordem alfabetica

    // variável para imprimir a lista
    let lista = ""; 

    for(let i = 0; i < produtoSalvo.length; i++){
        // loop para concatenar dados da lista
        lista += i + 1 + " - " + produtoSalvo[i] + "\n";
    }

    resp.innerText = `Produtos cadastrados.\n-------------------------------------------------\n${lista}`
}

window.addEventListener("load", mostrarLista)

frm.btLimpar.addEventListener("click", () =>{ // adiciona escuta ao botão btLimpar
    localStorage.removeItem("produtoSalvo");
    resp.innerText = `Não há produtos cadastrados.\n-------------------------------------------------`;
    frm.inProduto.focus();
    frm.reset();
})