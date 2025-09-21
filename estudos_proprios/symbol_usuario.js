// Cria um símbolo para ser usado como chave única
const SECRET = Symbol("secret");

// Define um objeto com propriedades comuns e uma propriedade "secreta"
const usuario = {
  nome: "Carlos",
  idade: 25,
  [SECRET]: "minhaSenhaSuperSecreta"
};

console.log("Propriedades enumeráveis:", Object.keys(usuario));
// Saída: [ 'nome', 'idade' ]
// A propriedade com Symbol não aparece aqui

// Para acessar as propriedades definidas com Symbol, usamos:
console.log("Propriedades com Symbol:", Object.getOwnPropertySymbols(usuario));
// Saída: [ Symbol(secret) ]

// Acessando o valor da propriedade "secreta" diretamente
console.log("Valor da propriedade secreta:", usuario[SECRET]);
// Saída: minhaSenhaSuperSecreta
