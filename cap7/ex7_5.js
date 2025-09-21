const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let nome = frm.inNome.value.split(" ");
    let email = "";
    let tam = nome.length;
    for(let i = 0 ; i < tam -1; i++){
        email += nome[i].charAt(0);
    }

    email += nome[tam - 1] + `@empresa.com.br`;

    resp.innerText = `E-mail: ${email.toLowerCase()}`;
})