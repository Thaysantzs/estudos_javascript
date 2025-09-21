const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");


frm.addEventListener("submit", (e) => {
    let nomeAluno = frm.inAluno.value;
    let nota1 = Number(frm.inNota1.value);
    let nota2 = Number(frm.inNota2.value);

    let soma = (nota1 + nota2) / 2;
    resp1.innerText = `Sua Media foi ${soma.toFixed(1)}`;

    if(soma >= 7.0){
        resp2.innerText = `Parabéns ${nomeAluno}! Você foi aprovado(a).`;
        resp2.style.color = "green";
    }else if(soma < 7.0){
        resp2.innerText = `Você foi reprovado(a).`;
        resp2.style.color = "red";
    }

    e.preventDefault()
})