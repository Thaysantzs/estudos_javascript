const frm = document.querySelector("form")
const h3 = document.querySelector("h3")

let saida = "";
let impar = 0
let par = 0

frm.addEventListener("submit", (e) => {
    e.preventDefault()

    let palavra = frm.inMensagem.value

    for(let i = 0; i < palavra.length; i++){

        if(i % 2 != 0){
            saida += palavra.charAt(i)
            impar++
        }

    }

    for(let i = 0; i < palavra.length; i++){

        if(i % 2 == 0){
            saida += palavra.charAt(i)
            par++
        }

    }

    frm.reset()
    frm.inMensagem.focus()

    h3.innerText = saida
})

frm.btDesc.addEventListener("click", () => {

    let original = ""

    const parte1 = saida.slice(0,impar)
    const parte2 = saida.slice(saida.length - par)

    for(let i = 0; i < parte2.length; i++){
        if(parte2[i]){
            original += parte2[i]
        }

        if(parte1[i]){
            original += parte1[i]
        }
    }

    h3.innerText = original
})