const frm = document.querySelector("form"); // obtém elementos da página
const dvVelas = document.querySelector("#divVelas");

const img = [
    "numero-1.png", "numero-2.png", "numero-3.png", "numero-4.png",
    "numero-5.png", "numero-6.png", "numero-7.png", "numero-8.png",
    "numero-9.png", "numero-0.png"
];

frm.addEventListener("submit", (e) =>{
    e.preventDefault(); // evita envio do form

    const idade = frm.inIdade.value; // obtém dados do campo "inIdade"
    procuraNumeros(idade); // chama função mostrarVelas()

    frm.reset();
    frm.inIdade.focus();
})

const procuraNumeros = (idade) =>{
    // loop para selecionar os números que compoem a idade do usuário
    for(let i = 0; i < idade.length; i++){
        // loop para selecionar os números que compoem a idade do usuário
        for(let l = 0; l < img.length; l++){
            if(img[l].includes(idade[i])){ 
                // cria elemento img para adicionar em dvVelas
                const novoNumero = document.createElement("img");
                novoNumero.src = "img/" + img[l];
                novoNumero.className = "imgVelas";
                dvVelas.appendChild(novoNumero);
                break; 
            }
        }
    }
}

frm.btReset.addEventListener("click", () =>{
    window.location.reload();
})  