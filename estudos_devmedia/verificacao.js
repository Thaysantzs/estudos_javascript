let funcionarios = [
    {id: 1, nome:"Carlos", habilitado: false},
    {id: 2, nome:"Pedro", habilitado: false},
    {id: 3, nome:"Roberto", habilitado: false},
    {id: 4, nome:"Ana", habilitado: false},
    {id: 5, nome:"Julia", habilitado: false},
    {id: 6, nome:"Matheus", habilitado: false},
    {id: 7, nome:"Leticia", habilitado: false},
    {id: 8, nome:"Fernanda", habilitado: false},
    {id: 9, nome:"Thiago", habilitado: true},
    {id: 10, nome:"Julio", habilitado: false},
    {id: 11, nome:"Antonio", habilitado: false}, 
];

let contador = 0;
let encontrouHabilitado = false;

while ( contador < funcionarios.length ) {

    let funcionario = funcionarios[contador];

    if( funcionario.habilitado == true ){
        console.log("Funcionário habilitado encontrado: " + funcionario.nome);
        encontrouHabilitado = true;
        break;
    }

    contador++;
}

if (!encontrouHabilitado) {
    console.log("Nenhum funcionário habilitado encontrado");
}