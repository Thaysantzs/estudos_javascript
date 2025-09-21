const frm = document.querySelector("form");
const resp = document.querySelector("h3");

let carros = [];

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita o envio do formulário

    let modelo = frm.inModelo.value; // obtém dados
    let preco = Number(frm.inPreco.value);

    carros.push({modelo, preco}); // adiciona dados ao vetor global

    frm.inModelo.value = "";
    frm.inPreco.value = "";
    frm.inModelo.focus() // posiciona cursor em inModelo

    // dispara um evento de click em btListar (equivale a um click no botão na página)
    frm.btListar.dispatchEvent(new Event("click"))
})


frm.btListar.addEventListener("click", () => { // "escuta" clique em btListar 
    if(carros.length == 0){ // se tamanho do vetor é igual a 0 
        alert("Não a carros na lista");
        return
    }

    // método reduce() concatena uma string, obtendo modelo e preço de cada veículo
    const lista = carros.reduce((acumulador, carro) =>
    acumulador + carro.modelo + " - R$: " + carro.preco.toFixed(2) + "\n", "")

    resp.innerText = `Lista dos Carros Cadastrados\n${"-".repeat(40)}\n${lista}`;
})

frm.btFiltrar.addEventListener("click", () => {
    const maximo = Number(prompt(`Qual o valor máximo que o cliente deseja pagar? `))

    if(maximo == 0 || maximo == isNaN(maximo)){ // se não informou ou valor é inválido
        return // retorna ...
    }

    // cria um novo vetor com os objetos que atendem a condição de filtro
    const carrosFilter = carros.filter(carro => carro.preco <= maximo)

    if(carrosFilter.length == 0) { // se tamanho do vetror igual a 0
        alert(`Não hà carros com preço inferior ou igual ao solicitado`);
        return
    }

    let lista = "";

    carrosFilter.forEach((carro) => {lista += `${carro.modelo} - R$: ${carro.preco.toFixed(2)}\n`});

    resp.innerText = `Carros até R$: ${maximo.toFixed(2)}\n${"-".repeat(40)}\n${lista}`;
})

frm.btSimular.addEventListener("click", () => {
    const desconto = Number(prompt(`Qual o percentual de desconto?`));

    if(desconto == 0 || isNaN(desconto)){ // se desconto for igaul a 0 ou invalido
        return // retorna .. 
    }

    const carrodesc = carros.map(axu => ({
        modelo: axu.modelo,
        preco: axu.preco - (axu.preco * desconto / 100)  
    }))

    let lista = "";

    for(const carro of carrodesc){
        lista += `${carro.modelo} - R$: ${carro.preco.toFixed(2)}\n`
    }

    resp.innerText = `Carros com desconto: ${desconto}%\n${"-".repeat(40)}\n${lista}`
})