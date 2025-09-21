// Desestruturação e operador Rest/Spread
/*let carros = [];
const modelo = "Fiesta";
const preco = 46800;

carros.push({modelo, preco});

console.log(carros);*/


/*let pacientes = ["Ana", "Carlos","João", "Sofia","Thiago", "Silvia"];

let [atender, proximo, ...outros] = pacientes;
console.log("Atender: " + atender);
console.log("Proximo: " + proximo);
console.log("Em espera: " + outros.join(" - "));*/


/*const carro = {modelo: "Corsa", preco: 59499};
const carro2 = {...carro, ano: 2012};
console.log(carro2);*/


/*let pedidos = ["Ana", "João", "Maria", "Thiago", "Roberto"];
let [pronto, preparo, ...fila] = pedidos;
console.log("Pronto: " + pronto);
console.log("Em preparo: " + preparo);
console.log("Na Fila: " + fila.join(" - "));*/

/*let dados = {nome: "Thiago Santiago", idade: 20};
let dados2 = {...dados, data: "20-07-2004"};
console.log(dados2)*/
// Desestruturação e operador Rest/Spread


// Map, Filter e Reduce
/*let numeros = [1, 3, 5, 7, 9]; // Vetor inicial
//variável  Array.map() new variable + arrow function + operação
let dobros = numeros.map(num => num * 2) //  Cada numero é obtido e multiplicado por 2
                                         // criando um novo array
console.log(dobros.join(" - "))*/ // 2, 6, 10, 14, 18


/*let dados = [
    {nome: "Thiago Santiago", idade: 21},
    {nome: "Bruno Santiago", idade: 21},
    {nome: "Maisla Amanda Santiago", idade: 29},
];
//variable array.map() new variable + arrow function + operation whit object
let dados2 = dados.map(aux => ({nome: aux.nome, nasc: 2025 - aux.idade}));

for(const pessoa of dados2){
    console.log(`${pessoa.nome} Nasceu em ${pessoa.nasc}`);
}*/

/*let numero = [2,15,16,20,35];
const pares = numero.filter(num => (num % 2 == 0));

console.log(pares.join(" - "));*/

/*let nomes = [
    {nome: "Thiago", idade: 20},
    {nome: "Bruno", idade: 20},
    {nome: "Maisla", idade: 28},
    {nome: "Osmar", idade: 49},
    {nome: "Silvia", idade: 48},
];
// variable array name filter() new variable filter condition
const filtro = nomes.filter(pessoa => (pessoa.idade >= 21 || pessoa.nome.includes("l")));
// para acessar a condição e preciso cria um for para pecorrer o filtro criado no caso (const filtro)
for(const aux of filtro){
    console.log(`Nome: ${aux.nome} - idade: ${aux.idade} `)
}

if(nomes.length == 0){
    console.log(`Não há nomes com essas condições...`)
}*/


/*const numeros = [10,9,8,7,6,5];

const soma = numeros.reduce((acumulador, num) => acumulador + num, 0);
console.log(`Soma: ${soma}`)*/


/*const idades = [10, 12, 5, 3, 20];

const maior = idades.reduce((a,b) => Math.max(a, b), 0)
console.log(maior);*/
// Map, Filter e Reduce


// sort() and reverse()

/*const nomes = ["Thiago", "Pedro", "Ana", "João"];
nomes.sort();
console.log(nomes.join(", "))*/

/*const numeros = [50, 100, 2];
numeros.sort((a,b) => a - b);
console.log(numeros.join(", "))*/