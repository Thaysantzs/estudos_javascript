let funcionarios = [
    {id: 1, nome:"Bruno", idade: 21, habilitado: true},
    {id: 2, nome:"Ana", idade: 35, habilitado: false},
    {id: 3, nome:"Carlos", idade: 22, habilitado: false},
    {id: 4, nome:"Jhonata", idade: 23, habilitado: true},
    {id: 5, nome:"Beatriz", idade: 18, habilitado: false},
    {id: 6, nome:"Carla", idade: 43, habilitado: false},
    {id: 7, nome:"Fabricio", idade: 32, habilitado: false},
    {id: 8, nome:"Thiago", idade: 20, habilitado: true},
    {id: 9, nome:"Marcela", idade: 20, habilitado: false},
    {id: 10, nome:"Janine", idade: 20, habilitado: true},
    {id: 11, nome:"Igor", idade: 20, habilitado: false},
    {id: 12, nome:"Bernado", idade: 20, habilitado: true},
    {id: 13, nome:"Julio", idade: 20, habilitado: false}
];

let contador = 0;
let encontrouHabilitado = false;

while ( contador < funcionarios.length ) {

    let funcionario = funcionarios[contador];

    if(funcionario.habilitado == true){
        console.log(`
            Id: ${funcionario.id}
            Nome: ${funcionario.nome}
            Idade: ${funcionario.idade}
            é Habilitado`);
        encontrouHabilitado = true;
    }
    contador++
}

if(!encontrouHabilitado){
    console.log("Funcionario Habilitado não encontrado !")
}