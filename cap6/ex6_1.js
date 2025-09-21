const frm = document.querySelector("form");
const respNome = document.querySelector("span");
const respLista = document.querySelector("h4");

const pacientes = []; // vetor para guardar o nome dos pacientes

// adiciona um "ouvinte" ao evento submit
frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita o envio do formulário

    let nome = frm.inPaciente.value; // obtém o nome do usuário
    pacientes.push(nome); // adiciona o nome no final do array

    let lista = ""; // string para concatenar o usuário

    // for tradicional (inicia em 0 e pecorre o tamanho do array)
    for(let i = 0; i < pacientes.length; i++){
        lista += `${i + 1}. ${pacientes[i]}\n`
    }

    respLista.innerText = lista; // exibe lista de pacientse na página
    frm.inPaciente.value = ""; // limpa o conteúdo do campo paciente
    frm.inPaciente.focus(); // posiciona o cursor no campo paciente
})


// adiciona um "ouvinte" ao evento click que está no form
frm.btUrgencia.addEventListener("click", () => {
    // verifica se as validações do form estão ok (no caso, paciente is required)
    if(!frm.checkValidity()){
        alert('Informe o nome do paciente a ser atendido em caráter de urgência');
        frm.inPaciente.focus(); // posiciona o cuso no campo 
        return; //  retorna ao formulário
    }

    const nome = frm.inPaciente.value; // obtém nome do paciente
    pacientes.unshift(nome); // adiciona o paciente no início do array

    let lista = ""; // string para concatenar pacientes

    // forEach() aplicado sobre o array pacientes
    pacientes.forEach((paciente, i) => {lista += `${i + 1}. ${paciente}\n`});
    respLista.innerText = lista; // exibe lista de pacientes na página
    frm.inPaciente.value = ""; // limpa conteúdo do campo de formulário
    frm.inPaciente.focus();  // posiciona o cursor no campo
})


frm.btAtender.addEventListener("click", () => {
    // verifica se tem pacientes no vetor
    if(pacientes.length == 0){
        alert("Não há pacientes na lista de espera");
        frm.inPaciente.focus();
        return
    }

    const atender = pacientes.shift(); // remove o primeiro da fila
    respNome.innerText = `Paciente em atendimento: ${atender}` // exibe o nome do paciente em atendimento

    let lista = "";

    pacientes.forEach((paciente, i) => (lista += `${i + 1}. ${paciente}\n`));
    respLista.innerText = lista; // exibe a lista de pacientes na página
})