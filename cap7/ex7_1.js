const anuncio = prompt("Anúncio: ");
let numPalavras = 0;
const tam = anuncio.length;

for(let i = 0; i < anuncio.length; i++){
    if(anuncio.charAt(i) == " "){
        numPalavras++;
    }
}

alert(`Anúncio: ${anuncio}\nN Palavras: ${(numPalavras + 1)}`);