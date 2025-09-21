const frm = document.querySelector("form");
const h3 = document.querySelector("h3");


frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inNumero.value);
    let soma = 0;
    let saida = "";

    for(let i = 1; i <= 10; i++){
        soma = i * num;
        saida += i + " x " + num + " = " + soma + "\n";
    }

    h3.innerText = `${saida}`
})