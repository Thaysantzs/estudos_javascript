const frm =  document.querySelector("form");
const resp = document.querySelector("pre");
const respServico = document.querySelector("p");


frm.addEventListener("submit", (e) =>{
    e.preventDefault(); // evita o envio do formulário

    const servico = frm.inServico.value;
    // verifa se há dados em localStorage
    if(localStorage.getItem("servicoSalvo")){
        const servicoSalvo = localStorage.getItem("servicoSalvo") + ";" + servico;
        localStorage.setItem("servicoSalvo", servicoSalvo) + servico;
    }else{
        localStorage.setItem("servicoSalvo", servico);
    }

    mostrarServico();
    frm.reset();
    frm.inServico.focus();
})

const mostrarServico = () =>{ 
    if(!localStorage.getItem("servicoSalvo")){ // senão ouver dados em localStorage
        resp.innerText = `Serviço em execução:\n--------------------------------------------------------------------------------\nNenhum serviço cadastrado...`;
        frm.inServico.focus()
        return;
    }

    const servicoSalvo = localStorage.getItem("servicoSalvo").split(";");

    resp.innerText = `Serviço em execução:                                       Serviço pendente: ${servicoSalvo.length}
--------------------------------------------------------------------------------\n${servicoSalvo[0]}`;
}

window.addEventListener("load", mostrarServico); // Ao carregar a página chama função

frm.btExecutar.addEventListener("click", () =>{
    if(!localStorage.getItem("servicoSalvo")){
        alert("Não há serviços cadastrados")
        frm.inServico.focus();
        return;
    }

    let saida= "";

    const servicoSalvo = localStorage.getItem("servicoSalvo").split(";");
    // aqui usamos um loop para concatenar os dados do vetor na variável "saida"
    for(let i = 1; i < servicoSalvo.length; i++){
        if(i < servicoSalvo.length - 1){
            saida += servicoSalvo[i] + ";";
        }else{
            saida += servicoSalvo[i]
        }
    }

    localStorage.removeItem("servicoSalvo");
    localStorage.setItem("servicoSalvo", saida);

    const numeroDeServico = saida.split(";");

     if(!localStorage.getItem("servicoSalvo")){
        resp.innerText = `Serviço em execução:
--------------------------------------------------------------------------------\nNão a serviço pendente...`;
     }else{
        resp.innerText = `Serviço em execução:                                       Serviço pendente: ${numeroDeServico.length}
--------------------------------------------------------------------------------\n${numeroDeServico[0]}`;
     }
})