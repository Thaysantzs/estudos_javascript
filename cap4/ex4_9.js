const frm = document.querySelector("form");
const h3 = document.querySelector("h3");
const h4 = document.querySelector("h4");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let a = Number(frm.inLadoA.value);
    let b = Number(frm.inLadoB.value);
    let c = Number(frm.inLadoC.value);

    if(a + b > c && b + c > a && a + c > b){
        h3.innerText = `Pode formar um Triângulo`;
    }else{
        h3.innerText = `Não pode formar um Triângulo`;
        return
    }

    if(a == b && a == c && b == c){
        h4.innerText = `Tipo: Equilátero` 
    }else if(a == b || b == c || c == a){
        h4.innerText = `Tipo: Isósceles` 
    }else if(a != b && a != c && b != c){
        h4.innerText = `Tipo: Escaleno` 
    }
})