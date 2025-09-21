const frm = document.querySelector("form");
const resp = document.querySelector("span");
const h4 = document.querySelector("h4");

let numeros = [];

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inNumero.value);

    frm.reset();
    frm.inNumero.focus();

    let existe = false;

    for(let i = 0; i < numeros.length; i++){
        if(num == numeros[i]){
            alert("Esse número já existe");
            existe = true;
            break;
        }
    }

    if(!existe){
        numeros.push(num);
    }

    resp.innerText = numeros
})

frm.btVerificar.addEventListener("click", () => {

    if(numeros.length == 0){
        alert("Não há números adicionados")
        return;
    }

    const compara = [...numeros];
    compara.sort((a,b) => a - b);

    if(numeros.toString() === compara.toString()){
        h4.innerText = "Atenção...Os números estão na ordem crescente";
    }else{
        h4.innerText = "Atenção...Os números não estão na ordem crescente"
    }
})