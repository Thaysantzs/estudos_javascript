var usuario = {
    id: 2,
    nome: "Thiago Santiago Rodrigues",
    idade: 17
};

var FaixaEtaria = usuario.idade >= 18

if(FaixaEtaria === true){

    console.log("Acesso permitido ao conteúdo.");
} else {

    console.log("Acesso negado, você possui apenas "+usuario.idade+" anos.");
}