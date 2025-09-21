const frm = document.querySelector("form")
const h3 = document.querySelector("h3")
const h4 = document.querySelector("h4")

frm.addEventListener("submit", (e) => {
    e.preventDefault();

    let diaInfracao = frm.inDate.value;
    let valor = Number(frm.inValor.value);
    let dataLimite = new Date();

    const partes = diaInfracao.split("-");
    dataLimite.setDate(Number(partes[2]));
    dataLimite.setMonth(Number(partes[1]) + 3);
    dataLimite.setFullYear(Number(partes[0]))

    let dia = dataLimite.getDate()
    let mes = dataLimite.getMonth()
    let ano = dataLimite.getFullYear()

    let diaZero = dia < 10 ? "0" + dia : dia
    let mesZero = mes < 10 ? "0" + mes : mes

    let total = valor - (valor * (20 / 100))
    h3.innerText = `Data limite para pagamento com desconto ${diaZero}/${mesZero}/${ano}`
    h4.innerText = `Valor com desconto R$: ${total.toFixed(2)}`
})