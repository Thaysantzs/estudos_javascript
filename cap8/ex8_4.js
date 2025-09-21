const frm = document.querySelector("form");
const h3 = document.querySelector("h3");

const itens = [];

// className é usado para mudar a classe do elemento select no html
frm.rbPizza.addEventListener("click", () => { //quando radio button é clicado
    frm.inBebida.className = "oculta"; // oculta select das bebidas
    frm.inPizza.className = "exibe"; // exibe select das pizzas
})

// className é usado para mudar a classe do elemento select no html
frm.rbBebida.addEventListener("click", () => { //quando radio button é clicado
    frm.inPizza.className = "oculta"; // oculta select das pizzas 
    frm.inBebida.className = "exibe"; // exibe select das bebidas
})

frm.inDetalhes.addEventListener("focus", () => {
    if(frm.rbPizza.checked){ // quando campo recebe o foco
        const pizza = frm.inPizza.value; // obtém valor do item selecionado
        // uso do operador ternário, para indicar o número de sabores
        const num = pizza == "media" ? 2 : pizza == "grande" ? 3 : 4;
        // atributo placeholder exibe uma dica de preenchimento  do campo 
        frm.inDetalhes.placeholder = `Até ${num} sabores`;
    }
})

frm.inDetalhes.addEventListener("blur", () => { // quando o campo perder o foco
    frm.inDetalhes.placeholder = ""; // limpa a dica de preenchimento
})

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita envio do form

    let produto;

    if(frm.rbPizza.checked){
        const num = frm.inPizza.selectedIndex; // obtém n do item selecionado
        produto = frm.inPizza.options[num].text; // texto do item selecionado
    }else{
        const num = frm.inBebida.selectedIndex;
        produto = frm.inBebida.options[num].text;
    }

    const detalhes = frm.inDetalhes.value;
    itens.push(produto + " ("+ detalhes +")");

    h3.innerText = itens.join("\n");

    frm.reset();
    frm.rbPizza.dispatchEvent(new Event("click")); // dispara click em rbPizza
})

