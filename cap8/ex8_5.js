import entradaDados from 'readline-sync'

const vinhos = []; // vetor que será adicionado os vinhos

do{ // loop "Do...While" para mostrar opções e chamar função
    console.log("\n\n===< Cadastro de Vinhos >===");
    console.log("=========================================");
    console.log("1- Inclusão de Vinhos");
    console.log("2- Listagem de Vinhos");
    console.log("3- Pesquisa de Vinhos");
    console.log("4- Média e Destaques");
    console.log("5- Finalizar");

    const opcao = Number(entradaDados.question("opcao: ")) // entrada de Dados
    if(opcao === 1){ // verificação dos Dados e execução das funções...
        incluir();
    }else if(opcao === 2){
        listar();
    }else if(opcao === 3){
        pesquisar();
    }else if(opcao === 4){
        calcularMedia();
    }else if(opcao === 5){
        break;
    }else{
        console.log("Opção Inválida...")
    }
}while(true)


function incluir(){ // declaração da função incluir()
    console.log("\n\n===< Inclusão de Vinhos >===");
    console.log("=========================================");

    const marca = entradaDados.question("Marca...: "); // entrada de Dados
    const tipo = entradaDados.question("Tipo...: ");
    const preco = Number(entradaDados.question("Preco R$: "));

    vinhos.push({marca, tipo, preco}); // adiciona Dados ao vetor
    console.log("Ok! Vinho cadastrado com sucesso");
}


function listar(){  // declaração da função listar()
    if(vinhos.length === 0){ // verifica se vetor possui Dados. Se não retorna para o inicio
        console.log("\nNão hà vinhos cadastrados...");
        return;
    }

    console.log("\n\n===< Listagem de Vinhos >===");
    console.log("=========================================");

    console.log("Marca............... Tipo............... Preço R$:");

    for(const vinho of vinhos){ // loop para percorrer vetor e listar os Dados
        console.log(`${vinho.marca.padEnd(20)} ${vinho.tipo.padEnd(20)}` + `${vinho.preco.toFixed(2).padStart(9)}`);
    }
}


function pesquisar(){ // declaração da função pesquisar()
    console.log("\n\n===< Pesquisar por Tipo de Vinho >===");
    console.log("=========================================");

    const pesq = entradaDados.question("Tipo...: "); // entrada dos dados de pesquisa
    let contador = 0;

    console.log("Marca............... Tipo............... Preço R$:");

    for(const vinho of vinhos){ // loop para percorrer o vetor e compara os dados com a pesquisa
        if(vinho.tipo.toUpperCase().includes(pesq.toUpperCase())){ // verifia se a o tipo de vinho pesquisado dentro do vetor vinhos
            console.log(`${vinho.marca.padEnd(20)} ${vinho.tipo.padEnd(20)}` + `${vinho.preco.toFixed(2).padStart(9)}`);
            contador++; // contador para verificar se o (if) foi atendido
        }
    }

    if(contador == 0){ // se contador for igual a (0) imprime mensagem
        console.log("\nNenhum vinho encontrado...");
    }
}


function calcularMedia(){ // declaração da função calcularMedia()
    console.log("\n\n===< Média e Destaques do Cadastros de Vinho >===");
    console.log("=========================================");

    if(vinhos.length === 0){ // se contador for igual a (0) imprime mensagem
        console.log("\nNão hà vinhos cadastrados...")
        return; // retorna para o inicio
    }

    let total = 0; // variável para somar o preco dos vinhos

    for(const vinho of vinhos){ // vetor que pecorre vinhos para soma o preco de cada a variável "total"
        total += vinho.preco; // execução da soma
    }

    const vinhosDestaques = [...vinhos]; // cópia do vetor vinhos

    vinhosDestaques.sort((a,b) => a.preco - b.preco); // Utilizamos o método "sort()" para orgaizar os valores dos vinhos do menor para o maior

    const media = total / vinhos.length; // media dos preços
    const menor = vinhosDestaques[0]; // vinho mais barato
    const maior = vinhosDestaques[vinhosDestaques.length - 1]; // vinho mais caro


    console.log("Preço Médio dos Vinhos R$: " + media.toFixed(2)); // imprime Dados...
    console.log("Menor R$: " + menor.preco.toFixed(2));
    console.log("Maior R$: " + maior.preco.toFixed(2));
}