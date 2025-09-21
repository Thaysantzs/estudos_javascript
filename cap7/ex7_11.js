import entradaDados from 'readline-sync'

console.log("Programa parcelas");

let num = Number(entradaDados.question("Digite o numero de vezes que deseja parcelar: "))
let data = new Date()

for(let i = 1; i < num; i++){
    data.setMonth(data.getMonth() + 1)

    const dia = data.getDate()
    const mes = data.getMonth() + 1
    const ano = data.getFullYear()

    const diaZero = dia < 10 ? "0" + dia : dia
    const mesZero = mes < 10 ? "0" + mes : mes
    console.log(`${i} Parcela: ${diaZero}/${mesZero}/${ano}`)
}