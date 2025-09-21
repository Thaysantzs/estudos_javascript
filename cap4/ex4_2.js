const frm = document.querySelector("form");
const resposta = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let nome = frm.inNome.value;
    let sexo = frm.inMasculino.checked;
    let altura = Number(frm.inAltura.value);

    let peso
    if(sexo){
        peso = 22 * Math.pow(altura, 2);
        resposta.innerText = `${nome}: Seu peso ideal é: ${peso.toFixed(2)}Kg`
    }else{
        peso = 21 * Math.pow(altura, 2);
        resposta.innerText = `${nome}: Seu peso ideal é: ${peso.toFixed(2)}Kg`
    }

})

frm.addEventListener("reset" , () => {
    resposta.innerText = ``;
})