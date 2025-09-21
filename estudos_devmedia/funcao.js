// Function tradicional
function retorna_versao(){
    return 1.1;
}

let versao = retorna_versao();

console.log(versao);



// Arrow function
const funcaoFlecha = (numero_1, numero_2) =>(numero_1 + numero_2);

let soma = funcaoFlecha(4,6);

console.log(soma);

