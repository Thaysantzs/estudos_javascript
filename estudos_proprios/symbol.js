// Se Symbol for comparado com outro Symbol usando sinal de (===) igualdade estrita o resultado será false.

let foo = Symbol('name');  
// Symbol('name') possui um Hash diferente de outro Symbol!! ex: dgfhdsgbfhdbfhd.
let bar = Symbol('name'); 
// Symbol('name') possui um Hash diferente de outro Symbol!! ex: 6758h4uth7-vrh7.

// console.log(foo === bar); // False.

let obj = {
    [Symbol('name')]: "Thiago",
    [Symbol('age')]: 20,
    cidade: "Distrito FederaL"
};

// O método Object.Keys() retorna (['cidade']) pois o método identifica como objeto somente 'cidade'.

// console.log(Object.keys(obj)); //['cidade'].
// console.log(Object.keys(obj));



// O método Object.getOwnPropertySymbols() retorna todas as propriedades que estão dentron do objeto (obj). 
const symbols = Object.getOwnPropertySymbols(obj);
 // [Symbol(name ), Symbol(age)].

const data = symbols.map(sym => obj[sym]);

// console.log(data);

// Um Symbol jamais será igual a outro, pois, cada Symbol criado usa um hash diferente!
