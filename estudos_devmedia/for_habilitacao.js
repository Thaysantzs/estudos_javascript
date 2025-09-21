let funcionarios = [
    {id: 1, nome: "Maria", habilitado: false},
    {id: 2, nome: "Carlos", habilitado: false},
    {id: 3, nome: "Leticia", habilitado: false},
    {id: 4, nome: "Thiago", habilitado: false},
    {id: 5, nome: "Rafael", habilitado: false}
];

let encontrouHabilitado = false;

for(let contador = 0; contador < funcionarios.length; contador++){

    let funcionario = funcionarios[contador];

    if(funcionario.habilitado == true){
        console.log("Funcionario habilitado encontrado: " + funcionario.nome);
        encontrouHabilitado = true;
        break;
    }
}

if(!encontrouHabilitado){
    console.log("Funcionario habilitado nao encontrado!!")
}