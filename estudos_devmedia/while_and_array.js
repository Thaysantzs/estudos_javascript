let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let total_impar = 0;
let total_par = 0;

let contador = 0;

while(contador < numeros.length){
    if(numeros[contador] % 2 == 0){
        total_par++;
    }else{
        total_impar++;
    }
    contador++;
}

console.log("O total de numeros impares e: "+total_impar)
console.log("O total de numeros pares e: "+total_par);