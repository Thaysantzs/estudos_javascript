const frm = document.querySelector("form");
const resp = document.querySelector("#outp1");


frm.rbSim.addEventListener("click", () => { // quando radio button é clicado
    // "className" é usado para mudar a classe do elemento "inConvenio" 
    frm.inConvenio.className = "exibe"; // exibe select convênio
})

frm.rbNao.addEventListener("click", () => { //quando radio button é clicado
    // "className" é usado para mudar a classe do elemento "inConvenio" 
    frm.inConvenio.className = "oculto"; // oculta select convênio
})

frm.addEventListener("submit", (e) => { 
    e.preventDefault(); // evita envio do formulário

    let valor = Number(frm.inValor.value); // obtém Dados de "inValor"

    let convenio // guarda convênio

    if(frm.rbSim.checked){ // se "rbSim" estiver selecionado
        // o método "selectedIndex" é usado para obter o índice da opção selecionada
        const num = frm.inConvenio.selectedIndex; // obtém número do índice
        // aqui usamos "[num]" para extrair os texto com o método ".text"
        convenio = frm.inConvenio.options[num].text // obtém texto através do índice
    }else if(frm.rbNao.checked){ // se "rbNao" estiver selecionado
        convenio = "Sem Convênio" // convênio é igual a "Sem Convênio"
    }

    resp.innerText = calcularDesconto(convenio,valor) // imprime função
})


function calcularDesconto(convenio, valor){ // função para calcular Desconto e valor 

    let desconto = 0;
    let total = 0;

    if(convenio == "Saúde Animal"){ // se convênio for igual hà "Saúde Animal"
        desconto = valor * 0.5;
        total = valor - desconto;
    }else if(convenio == "Amigo dos Animais"){ // se convênio for igual hà "Amigo dos Animais"
        desconto = valor * 0.2;
        total = valor - desconto;
    }else if(convenio == "Sem Convênio"){ // se convênio for igual hà "Sem Convênio"
        desconto = valor * 0.1;
        total = valor - desconto;
    }

    //retorna desconto e total
    return `Desconto: R$: ${desconto.toFixed(2)}\nA pagar: R$: ${total.toFixed(2)}`;
}