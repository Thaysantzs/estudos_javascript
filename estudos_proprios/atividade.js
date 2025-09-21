/* Soma do Fatorial de um numero
let  numero = 5;
let fatorial = 1;

if(numero <= 0){

    console.log("O número precisa ser um inteiro positivo!");

}else if(numero >= 1){

    while(numero >= 1){
        fatorial = fatorial * numero;
        console.log(fatorial);
        numero--;
    }

}*/

let numero = [10, 20, 30, 40, 50];
let soma = 0;

for(let i = 0 ; i < numero.length; i++){
    soma = soma + numero[i];
    console.log(soma);
}
