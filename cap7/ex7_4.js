const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {

    e.preventDefault();

    let nome = frm.inNome.value.trim();

    if(!nome.includes(" ")){
        alert("Digite o nome completo")
        return;
    }

    frm.reset();
    frm.inNome.focus();

    const priEspaco = nome.indexOf(" ");
    const ultEspaco = nome.lastIndexOf(" ");

    resp.innerText = `${nome.substr(0,priEspaco)} ${nome.substr(ultEspaco)}`;
})