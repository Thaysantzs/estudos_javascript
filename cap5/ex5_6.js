const frm = document.querySelector("form");
const resp = document.querySelector("h4");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let num = Number(frm.inNumero.value);
    let count = 0;

    for(let i = 2; i <= num / 2; i ++){
        if(num % i == 0){
            count = 1;
            break;
        }
    }

    if(num > 1 && !count){
        resp.innerText = `${num} é um número primo`;
    }else{
        resp.innerText = `${num} Não é primo`;
    }
})
