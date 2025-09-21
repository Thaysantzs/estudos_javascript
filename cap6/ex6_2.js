const frm = document.querySelector("form");
const resp1 = document.querySelector("#outErros");
const resp2 = document.querySelector("#outChances");
const resp3 = document.querySelector("#outDicas");

let erros = [];
let CHANCHE = 6;
let numeroSorteado = Math.floor(Math.random() * 100) + 1;

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inNumero.value);

    if(num == numeroSorteado){
        resp3.innerText = `Parabéns!! Número Sorteado: ${numeroSorteado}`;
        frm.btSubmit.disabled = true;
        frm.btNovo.className = "exibe";
    }else{
        if(erros.includes(num)){
            alert(`Você já apostou o número ${num}. Tente novamente...`)
        }else{

            erros.push(num)

            let numErros = erros.length;
            let numChances = CHANCHE - numErros;

            resp1.innerText = `${numErros} (${erros.join(",")})`;
            resp2.innerText = numChances;

            if(numChances == 0){
                alert(`Suas Chances acabaram...`);
                frm.btSubmit.disabled = true;
                frm.btNovo.className = "exibe";
                resp3.innerText = `Game Over!! Número Sorteado: ${numeroSorteado}`;
            }else{
                let dica = num < numeroSorteado ? "maior" : "menor";
                resp3.innerText = `Dica: Tente um número ${dica} que ${num}`;
            }

        }
    }

    frm.inNumero.value = "";
    frm.inNumero.focus();
})

frm.btNovo.addEventListener("click", () => {
    location.reload();
})