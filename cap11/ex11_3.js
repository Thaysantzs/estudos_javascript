const frm = document.querySelector("form");  // cria  referência ao form

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita envio do form

    // obtém conteúdo dos campos (.trim() remove espaços na palavra no inicio e fim)
    const palavra = frm.inPalavra.value.trim();
    const dica = frm.inDica.value;

    // valida preenchimento (palavra não deve possuir espaço em branco no meio)
    if(palavra.includes(" ")){
        alert("informe uma palavra válida (sem espaços)");
        frm.inPalavra.focus();
        return;
    }

    // se já existem dados em localStorage, grava conteúdo anterior + ";" +  palavra / dica
    if(localStorage.getItem("jogoPalavra")){
        localStorage.setItem("jogoPalavra", localStorage.getItem("jogoPalavra") + ";" + palavra);
        localStorage.setItem("jogoDica", localStorage.getItem("jogoDica") + ";" + dica);
    }else{
        // senão, é a primeira inclusão: grava penas a palavra / dica
        localStorage.setItem("jogoPalavra", palavra);
        localStorage.setItem("jogoDica", dica);
    }

    // verifica se salvou
    if(localStorage.getItem("jogoPalavra")){
        alert(`Ok Palavra ${palavra} Cadastrada com sucesso`);
    }

    frm.reset(); // limpa form
    frm.inPalavra.focus(); // joga foco em in Palavra
});
