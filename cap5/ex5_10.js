const frm = document.querySelector("form");
const resp = document.querySelector("h4");
const resp2 = document.querySelector("h5");

frm.addEventListener("submit", (e) => {
    e.preventDefault();
    let num = Number(frm.inNumero.value);
    let soma = 0;
    let saida = "";

    for(let i = 1; i < num; i++){


        if(num % i == 0){
            saida += i + ", ";
            soma = soma + i;
        }
    }

    if(soma == num){
        resp.innerText = `Os Divisores do numero ${num} é: ${saida.slice(0, -2)} Soma(${soma}) `;
        resp2.innerText = `${num} É um numero perfeito`;
    }else{
        resp.innerText = `Os Divisores do numero ${num} é: ${saida.slice(0, -2)}  Soma(${soma}) `;
        resp2.innerText = `${num} Não é um numero perfeito`;
    }
})