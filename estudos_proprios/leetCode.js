/* 
--Soma de Dois números--

function soma(n1,n2){
    return n1 + n2;
}

let soma = soma(3,5);
console.log(soma);*/


// Par ou Ímpar


/*const numero = (numero_1) => {
    let valor; 

    if(numero_1 % 2 == 0){
        valor = "Par";
    }else{
        valor = "Ímpar"
    }
    return valor;
}

let meu_numero = numero(10);

console.log("Seu numero é "+meu_numero+".");*/



// Contador de Caracteres



/*const frase = (palavra) => {

    let valorPalavra = palavra.length;
    return valorPalavra;
}

let nome = "Thiago";

let numero = frase(nome);

console.log(numero);*/



//--Qual o Maior número--



/*function maiorNumero(n1,n2,n3){
    if(n1 > n2 && n1 > n3){
        return n1;
    }else if(n2 > n3 && n2 > n1){
        return n2;
    }else{
        return n3;
    }
}

let compara = maiorNumero(3,7,5);

console.log(compara);*/



//Tabuada Simples



/*function tabuada(numero){
    let i = 1;
    while(i <= 10){
        let resultado = i * numero;
        console.log(resultado);
        i++
    }
}

tabuada(5);*/

// Retorna nome invertido
/*function reverseString(str) {
    let newString = "";
    for (let i = str.length - 1; i >= 0; i--) {
        newString += str[i];
    }
    return newString;
}


console.log(reverseString('Thiago'));*/

/*function numeroFatorial(numero){
    let resultado = numero;

    while(numero > 1){
        numero--;
        resultado = resultado * numero;
    }
    return resultado
}

console.log(numeroFatorial(5));*/