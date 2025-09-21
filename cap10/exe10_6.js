const frm = document.querySelector("form"); // obtém dados do form
const dvClubes = document.querySelector("#divClubes");

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita o envio do form

    const clube = frm.inClube.value;

    let h5 = document.createElement("h5"); // cria elemento h5
    let texto = document.createTextNode(clube); // cria texto

    h5.appendChild(texto); // adiciona elemento filho no elmento pai
    dvClubes.appendChild(h5);

    frm.reset(); 
    frm.inClube.focus(); // adiciona cursor em inClube
})

frm.btMontar.addEventListener("click", () => {
    const numeroElementos = document.querySelectorAll("h5");

    if(numeroElementos.length % 2 == 1 || numeroElementos.length == 0){
        alert("Não foi possível montar uma tabela, é preciso adicionar o time e seu adversário..");
        return;
    }

    const tabela = document.createElement("table"); // cria um elemento table
    tabela.className = "table table-striped"; // adiciona classe a tabela

    for(let i = 0; i < numeroElementos.length; i++){
        const linha = tabela.insertRow(-1);

        const col0 = linha.insertCell(0)
        const col1 = linha.insertCell(1)

        col0.innerText = numeroElementos[i].innerText;

        i = i + 1;

        col1.innerText = numeroElementos[i].innerText;
    }

    dvClubes.appendChild(tabela);

    frm.btMontar.disabled = true;
    frm.btAdicionar.disabled = true;
})

frm.btNovosClubes.addEventListener("click", () => {
    window.location.reload();
})