import entradaDados, { question } from 'readline-sync';
// exercicio 1 -->
/*console.log("Olá, Mundo.");*/


// exercicio 2 -->
/*let nome = entradaDados.question("Informe seu nome: ");
console.log(`Olá ${nome}, é um prazer te conhecer!`);*/


// exercicio 3 -->
/*let nome = entradaDados.question("Informe seu nome: ");
let salario = entradaDados.question("Informe seu salario: ");

console.log(`Nome do funcionário: ${nome}`);
console.log(`Salário: ${salario}`);
console.log(`Funcionario ${nome} tem o salário de R$${salario} em Junho`);*/


// exercicio 4 -->
/*let n1 = entradaDados.question("Digite n1: ");
let n2 = entradaDados.question("Digite n2: ");
let soma = Number(n1) + Number(n2);

console.log(`A soma dos números n1 + n2 é: ${soma}`);*/


// exercicio 5 -->
/*let n1 = entradaDados.question("Digite n1: ");
let n2 = entradaDados.question("Digite n2: ");
let soma = Number(n1) + Number(n2);
let media = soma / 2;
console.log(`A média entre ${n1} e ${n2} é igual à ${media}`);*/


// exercicio 6 -->
/*let numero = entradaDados.question("Digite um numero: ")
let sucessor = Number(numero) + 1;
let antecessor = numero - 1;
console.log(`O antecessor de seu numero é ${antecessor} e o sucessor é ${sucessor}`);*/


// exercicio 7 -->
/*let numero = entradaDados.question("Digite um numero: ");
let dobro = Number(numero) * 2;
let tercaParte = Number(numero) / 3;

console.log(`A terça parte do número ${numero} é ${tercaParte} e seu dobro é ${dobro}`);*/

// exercicio 8 -->
/*let m = entradaDados.question("Digite uma distancia em Metros: ");
let km = m / 1000;
let hm = m / 100;
let dam= m / 10;

let dm = m * 10;
let cm = m * 100;
let mm = m * 1000;

console.log(`\nA distância de ${m} corresponde a:
    ${km}km           ${dm}dm
    ${hm}hm            ${cm}cm
    ${dam}dam           ${mm}mm 
`);*/


// exercicio 9 -->
/*let saldo = entradaDados.question("Digite seu saldo: ");
let saldoemDolar = saldo / 3.45;
console.log(`Você pode comprar R$${saldoemDolar.toFixed(2)} dolares com ${saldo} reais.`)*/

// exercicio 10 -->
/*let tinta = 2
let altura = entradaDados.question("Digite a altura da parede: ");
let largura = entradaDados.question("Digite a largura da parede: ");
let tamanhoParede = altura * largura;
let latasDeTinta = tamanhoParede / tinta;
console.log(`Para pinta uma parede cuja a àrea é de ${tamanhoParede}m você vai precisar de ${latasDeTinta} lastas de tinta.`);*/

// exercicio 11 -->
/*let delta;
let a = entradaDados.question("Digite o valor de 'a': ");
let b = entradaDados.question("Digite o valor de 'b': ");
let c = entradaDados.question("Digite o valor de 'c': ");
delta = (Number(b) * Number(b)) -4 * Number(a) * Number(c);
if(delta == 0){
    console.log("Os valores de x1 e x2 são iguais!");
}else{
    let x1 = (-b + Math.sqrt(delta)) / (2 * a);
    let x2 = (-b - Math.sqrt(delta)) / (2 * a);
    console.log(`Sua equação possui o Delta no valor de ${delta} e X1 é igual a ${x1.toFixed(2)} e X2 é igual a ${x2.toFixed(2)}`);

}*/


// exercicio 12 -->
/*let produtos = [
    {id: 0, nome:"Celular", valor: 1499.90},
    {id: 1,nome:"Geladeira", valor: 3699.90},
    {id: 2,nome:"Microondas", valor: 430.00},
    {id: 3,nome:"Fogao", valor: 279.90},
    {id: 4,nome:"Panela", valor: 57.99},
    {id: 5,nome:"Notebook", valor: 1350.00},
    {id: 6,nome:"Air Fryer", valor: 299.90},
];

console.log(`--------------------------------------`)
console.log(`      Bem-vindo as Casas Bhaia`)
console.log(`--------------------------------------`)

for(let i in produtos){
    let nomeProduto = produtos[i].nome;
    console.log(`Disponível:  ${nomeProduto}`)
}

let produto = entradaDados.question("Digite o nome do produto: ")
let desconto = 5;
let valorDesconto;
let precoFinal;

switch(produto){
    case "Celular": 
        valorDesconto = produtos[0].valor * (desconto/100);
        precoFinal = produtos[0].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`);
        break;

    case "Geladeira":
        valorDesconto = produtos[1].valor * (desconto/100);
        precoFinal = produtos[1].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`);
        break;

    case "Microondas":
        valorDesconto = produtos[2].valor * (desconto/100);
        precoFinal = produtos[2].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`);
        break;

    case "Fogao":
        valorDesconto = produtos[3].valor * (desconto/100);
        precoFinal = produtos[3].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`); 
        break;

    case "Panela":
        valorDesconto = produtos[4].valor * (desconto/100);
        precoFinal = produtos[4].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`);
        break;

    case "Notebook":
        valorDesconto = produtos[5].valor * (desconto/100);
        precoFinal = produtos[5].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`);
        break;

    case "Air Fryer":
        valorDesconto = produtos[6].valor * (desconto/100);
        precoFinal = produtos[6].valor - valorDesconto;
        console.log(`O valor do produto com desconto de ${desconto}% é de R$${precoFinal.toFixed(2)}`);
        break;

    default: 
        console.log("Produto não encontrado!");
        break;
}*/


// exercicio 13 -->
/*let nomefuncionario = entradaDados.question("Digite seu nome: ");
let salario = entradaDados.question("Digite seu salario: ");
let aumento = salario * (15/100);
let novosalario = Number(salario) + Number(aumento);

console.log(`O funcionario ${nomefuncionario}, recebeu um aumento de 15%. Seu novo salário é: ${novosalario.toFixed(2)}`);*/


// exercicio 14 -->
/*console.log(`---------------------------------`);
console.log(` Sistema de pagamento de locação`);
console.log(`---------------------------------`);

let km = entradaDados.question(`\nQuantos km foram rodados com o carro: `);
let dias = entradaDados.question(`\nQuantos dias o carro ficou alugado: `);
let valorAPagar = (Number(dias) * 90) + (Number(km) * 0.20);
console.log(`O valor total a se pagar é de : ${valorAPagar.toFixed(2)}`);*/


// exercicio 15 -->
/*let dias = entradaDados.question(`Quantos dias voce trabalhou esse mes: `);
let salario = dias * (8*25);
console.log(`Seu salário é de: R$${salario.toFixed(2)}`);*/


// exercicio 16 -->
/*let cigarrosDia = entradaDados.question(`Quantos cigarros voce fuma por dia: `);
let tempoFumado = entradaDados.question(`A quanto tempo voce fuma: `);

let horasFumadas = ((Number(cigarrosDia) * 10)/60) * (Number(tempoFumado) * 365);
let diasDeVidaPerdido = horasFumadas / 24;
console.log(`Você já perdeu ${diasDeVidaPerdido.toFixed(1)} dias de vida :(`);*/


// exercicio 17 -->
/*let velocidade = entradaDados.question("Qual a velocidade: ");
let valorMulta = 5.00;

if(velocidade >= 80){
    let multa = valorMulta * velocidade;
    console.log(`Você ultrapassou a velocidade máxima exigida de 80km/h o valor da multa é de R$${multa}`);
}else{
    console.log(`Você andou no limite da via!`);
}*/


// exercicio 18 -->
/*let dataNascimento = entradaDados.question(`Digite o ano do eu nascimento: `);
let ano = new Date();

let idade = ano.getFullYear() - dataNascimento;

if(idade >= 16){
    console.log(`Pode votar!`)
}else{
    console.log(`Não pode votar!`)
}*/


// exercicio 19 -->
/*let nota1 = entradaDados.question(`Digite nota 1 : `);
let nota2 = entradaDados.question(`Digite nota 2 : `);
let media = (Number(nota1) + Number(nota2)) / 2;

if(media >=7){
    console.log(`Parabéns!! você teve um ótimo aproveitamento`);
}else{
    console.log(`Você não teve um bom aproveitamento!`);
}*/


// exercicio 20 -->
/*let numero = entradaDados.question(`Digite um numero : `);

if(numero % 2 == 0){
    console.log(`numero ${numero} é PAR.`);
}else{
    console.log(`numero ${numero} é ÍMPAR.`);
}*/


// ATIVIDADE VIDEO -->
/*let resp = " ";

do{
    resp = entradaDados.question(`\n
=========================
|         MENU          |
=========================
| [1] De 1 a 10         |
| [2] De 10 a 1         |
| [3] Sair              |
=========================
Numero: `);

    let saida = "";

    if(resp == Number(1)){
        let count = 1;
        while(count <= 10){
            saida += count + " ";
            count++;
        }
        console.log(saida);
    }else if(resp == Number(2)){
        let count = 10;
        while(count >= 1){
            saida += count + " ";
            count--;
        }
        console.log(saida);
    }
}while(resp != Number(3));

console.log("Fim do programa!!");*/


// exercicio 21 -->
/*let verificaAno = entradaDados.question(`Digite o ano para saber se ele e bissexto ou nao: `);

if(verificaAno % 4 === 0 && verificaAno % 100 != 0){
    console.log(`${verificaAno} é bissexto!`);
}else if(verificaAno % 4 === 0){
    console.log(`${verificaAno} Não é bissexto!`);
}else if(verificaAno % 4 != 0 && verificaAno % 100 === 0){
    console.log(`${verificaAno} Não é bissexto!`);
}*/


// exercicio 22 -->
/*let dataNascimento = entradaDados.question(`Digite sua data de nascimento: `);
let ano = new Date();

let idade = ano.getFullYear() - Number(dataNascimento);

if(idade > 18 && idade != 18){
    idade = idade - 18;
    console.log(`Já se passaram ${idade} anos do seu alistamento.`);
}else if(idade < 18){
    idade = 18 - idade;
    console.log(`Faltam ${idade} anos para o seu alistamento.`);
}else{
    console.log(`Está no ano do seu alistamento!`)
}*/

// exercicio 23 -->
/*console.log('---Promoções exclusivas do dia da Mulher!!---');

let nome = entradaDados.question('Digite seu nome: ');
let sexo = entradaDados.question('Digite seu sexo [M/F]: ');
let valorCompras = entradaDados.question('Digite o valor das compras: ');

if(sexo === "F"){
    valorCompras = valorCompras - (valorCompras * (13 / 100));
    console.log(`Obrigado pela compara Senhor(a) ${nome}, o valor da sua compra com desconto foi de  ${valorCompras}`);
}else if(sexo === "M"){
    valorCompras = valorCompras - (valorCompras * (5 / 100));
    console.log(`Obrigado pela compara Senhor(a) ${nome}, o valor da sua compra com desconto foi de  ${valorCompras}`);
}*/


// exercicio 24 -->
/*let percorrerKm = entradaDados.question(`Quantos Km será a viagem: `);
let total; 

if(percorrerKm >= 200){
    total = percorrerKm * 0.50;
    console.log(`Sua viagem ficará no valor de ${total}`)
}else{
    total = percorrerKm * 0.45
    console.log(`Sua viagem ficará no valor de ${total}`);
}*/


// exercicio 25 -->
/*console.log(`Vamos Cria um triângulo`);
let x = entradaDados.question(`Digite o valor de x: `);
let y = entradaDados.question(`Digite o valor de y: `);
let z = entradaDados.question(`Digite o valor de z: `);

if((Number(x) + Number(y)) > z && (Number(z) + Number(y)) > x && (Number(x) + Number(z)) > y){
    console.log(`Foi possível forma um triângulo!`);
}else{
    console.log(`Nào foi possível forma um triângulo!`);
}*/


// exercicio 26 -->
/*let n1 = entradaDados.question(`Digite um numero: `)
let n2 = entradaDados.question(`Digite outro numero: `)


if(Number(n1) > Number(n2)){
    console.log(`Número ${n1} é maior que número ${n2}`);
}else if(Number(n2) > Number(n1)){
    console.log(`Número ${n2} é maior que número ${n1}`);
}else{
    console.log(`Não existe valor maior, os dois são iguais!`);
}*/


// exercicio 27 -->
/*let nota1 = entradaDados.question(`Digite sua primeira nota: `);
let nota2 = entradaDados.question(`Digite sua segunda nota: `);

let media = (Number(nota1) + Number(nota2)) / 2;

if(media >= 7){
    console.log(`Sua media foi de ${media} --> Status: APROVADO!`);
}else if(media >= 5 && media <= 6.9){
    console.log(`Sua media foi de ${media} --> Status: RECUPERAÇÃO!`);
}else if(media <= 4.9){
    console.log(`Sua media foi de ${media} --> Status: REPROVADO!`);
}*/


// exercicio 28 -->
/*let largura = entradaDados.question(`Qual a largura da Area: `);
let comprimento = entradaDados.question(`Qual a comprimento da Area: `);

let area = Number(largura) * Number(comprimento);

if(area < 100){
    console.log(`TERRENO POPULAR`);
}else if(area >= 100 && area < 500){
    console.log(`TERRENO MASTER`);
}else if(area > 500){
    console.log(`TERRENO VIP`)
}*/


// exercicio 29 -->
/*let nomeFuncionario = entradaDados.question(`Digite seu nome: `);
let salario = entradaDados.question(`Digite seu salario: `);
let tempoNaEmpresa = entradaDados.question(`Digite seu tempo na empresa: `);

if(tempoNaEmpresa == 3){
    salario = Number(salario) +  (Number(salario) * (3 / 100));
    console.log(`Funcionario: ${nomeFuncionario} | Tempo na empresa: ${tempoNaEmpresa} | Salário com 3% de acrecimo: ${salario}`)
}else if(tempoNaEmpresa > 3 && tempoNaEmpresa < 10){
    salario = Number(salario) +  (Number(salario) * (13 / 100));
    console.log(`Funcionario: ${nomeFuncionario} | Tempo na empresa: ${tempoNaEmpresa} | Salário com 13% de acrecimo: ${salario}`)
}else if(tempoNaEmpresa > 10){
    salario = Number(salario) +  (Number(salario) *(20 / 100));
    console.log(`Funcionario: ${nomeFuncionario} | Tempo na empresa: ${tempoNaEmpresa} | Salário com 20% de acrecimo: ${salario}`)
}*/


// exercicio 30 -->
/*console.log(`\nVamos Cria um triângulo`);
let x = entradaDados.question(`Digite o valor de x: `);
let y = entradaDados.question(`Digite o valor de y: `);
let z = entradaDados.question(`Digite o valor de z: `);

if((Number(x) + Number(y)) > z && (Number(z) + Number(y)) > x && (Number(x) + Number(z)) > y){
    if(x == y && x == z){
        console.log(`Foi criado um triângulo EQUILÁTERO`)
    }else if(x == y || x == z || y == z ){
        console.log(`Foi criado um triângulo ISÓSCELES`)
    }else if(x != y && y != z && x != z){
        console.log(`Foi criado um triângulo ESCALENO`)
    }
}else{
    console.log(`\nNào foi possível forma um triângulo!`);
}*/


// exercicio 31 -->
/*let opcoes = ["pedra", "papel", "tesoura"];;
let resposta = opcoes[Math.floor(Math.random() * opcoes.length)];

let entrada = entradaDados.question(`
---------- Vamos Jogar Pedra Papel e Tesoura ----------

Escolha entre --> [pedra, papel ou tesoura]: `);

if(entrada == "pedra" && resposta == "tesoura" || entrada == "tesoura" && resposta == "papel" || entrada == "papel" && resposta == "pedra"){
    console.log(`\n${entrada} x ${resposta} --> Você ganhou`);
}else if(entrada === resposta){
    console.log(`\n${entrada} x ${resposta} --> Deu empate`);
}else{
    console.log(`\n${entrada} x ${resposta} --> Você perdeu`);
}*/


// exercicio 32 -->
/*let numeroEscolhido = Math.floor(Math.random() * 4) + 1;
let numeroUsuario = " ";
let count = 1;

// Funcao que verifica digito
function verificaNumero(){
    numeroUsuario = entradaDados.question(`\nDigito invalido, seu numero deve estar entre 1 a 5: `);
    return numeroEscolhido;
}

console.log(`\n---------- Acerte o Número ----------`);

do{
    numeroUsuario = entradaDados.question(`\nChute um numero de 1 a 5: `);

    if(numeroUsuario > 5 || numeroUsuario < 1 || numeroUsuario == ""){

        verificaNumero();
        if(numeroUsuario != numeroEscolhido && count < 2){
            console.log(`Número errado Tente novamente!`);
        }else if(numeroUsuario == numeroEscolhido){
            console.log(`Parabéns você acertou!`)
            break;
        }

    } else if(numeroUsuario != numeroEscolhido && count < 2){
        console.log(`Número errado Tente novamente!`);
    }else if(numeroUsuario == numeroEscolhido){
        console.log(`Parabéns você acertou!`)
        break;
    }
    
    count++;
}while(count <= 3)

if(numeroUsuario != numeroEscolhido){
    console.log(`Suas chances acabaram o número correto era ${numeroEscolhido}`);
}*/

// exercicio 33 -->
/*console.log(`---------- Bem-vindo à Imobiliária ----------`);

let valorCasa = entradaDados.question(`\nDigite o valor da casa: `);
let salario = entradaDados.question(`\nDigite o seu salario: `);
let anos = entradaDados.question(`\nEm quantos anos voce vai pagar a casa: `);

let meses = Number(anos) * 12;
let parcela = Number(valorCasa) / Number(meses);

let porcetagem = (Number(salario) * (30 / 100))

if(parcela <= porcetagem){
    console.log(`Seu emprestimo foi aceito!`);
}else{
    console.log(`Emprestimo Negado!`);
}*/


// exercicio 34 -->
/*let altura = entradaDados.question(`Digite sua altura!`);
let peso = entradaDados.question(`Digite seu peso!`);

let imc = peso / (altura * altura);

if(imc < 18.5){
    console.log(`Abaixo de peso`);
}else if(imc >= 18.5 && imc < 25){
    console.log(`Peso ideal`);
}else if(imc >= 25 && imc < 30){
    console.log(`Sobre peso`);
}else if(imc >= 30 && imc < 40){
    console.log(`Obesidade`);
}else if(imc >= 40){
    console.log(`Obesidade morbida`);
}*/


// exercicio 35 -->
/*console.log(`
--------------------------
|    Escolha um carro    |
--------------------------
|   [1] Carro Popular    |
|   [2] Carro de Luxo    |
--------------------------`);


let escolha = entradaDados.question(`Escolha um carro: `);
let dias = entradaDados.question(`Qauntidade de dias: `);

if(escolha == 1){
    let km = entradaDados.question(`Quantos kms rodados: `);
    if(km <=100){
        let soma = (dias * 90) + (km * 0.20);
        console.log(`valor à pagar: ${soma}`);
    }else if(km > 100){
        let soma = (dias * 90) + (km * 0.10);
        console.log(`valor à pagar: ${soma}`);
    }
}else if(escolha == 2){
    let km = entradaDados.question(`Quantos kms rodados: `);
    if(km <=100){
        let soma = (dias * 150) + (km * 0.30);
        console.log(`valor à pagar: ${soma}`);
    }else if(km > 100){
        let soma = (dias * 150) + (km * 0.25);
        console.log(`valor à pagar: ${soma}`);
    }
}*/


// exercicio 36 -->
/*let horasAtividade = entradaDados.question(`Digite horas de atividade fisica: `);

if(horasAtividade < 10){
    let soma = Number(horasAtividade) * 2;
    let converter = soma * 0.5;
    console.log(`Você ganhou ${soma} pontos! e sue saldo é de R$ ${converter}`);
} else if(horasAtividade >= 10 && horasAtividade < 20){
    let soma = Number(horasAtividade) * 5;
    let converter = soma * 0.5;
    console.log(`Você ganhou ${soma} pontos! e sue saldo é de R$ ${converter}`);
}else if(horasAtividade >= 20){
    let soma = Number(horasAtividade) * 10;
    let converter = soma * 0.5;
    console.log(`Você ganhou ${soma} pontos! e sue saldo é de R$ ${converter}`);
}*/


// exercicio 37 -->
/*let salarioAtual = entradaDados.question(`Digite o seu salario: `);
let genero = entradaDados.question(`Digite seu sexo [M/F]: `);
let anosEmpresa = entradaDados.question(`Digite anos de empresa: `);

if(genero == "F"){
    if(anosEmpresa < 15){
        let novoSalario = Number(salarioAtual) + (salarioAtual * (5 / 100));
        console.log(`Seu salário será de R$${novoSalario}`);
    }else if(anosEmpresa >= 15 && anosEmpresa < 20){
        let novoSalario = Number(salarioAtual) + (salarioAtual * (12 / 100));
        console.log(`Seu salário será de R$${novoSalario}`);
    }else if(anosEmpresa > 20){
        let novoSalario = Number(salarioAtual) + (salarioAtual * (23 / 100));
        console.log(`Seu salário será de R$${novoSalario}`);
    }
}else if(genero == "M"){
    if(anosEmpresa < 20){
        let novoSalario = Number(salarioAtual) + (salarioAtual * (3 / 100));
        console.log(`Seu salário será de R$${novoSalario}`);
    }else if(anosEmpresa >= 20 && anosEmpresa < 30){
        let novoSalario = Number(salarioAtual) + (salarioAtual * (13 / 100));
        console.log(`Seu salário será de R$${novoSalario}`);
    }else if(anosEmpresa > 30){
        let novoSalario = Number(salarioAtual) + (salarioAtual * (25 / 100));
        console.log(`Seu salário será de R$${novoSalario}`);
    }
}*/


// exercicio 38 -->
/*let saida = " "

for(let count = 6; count <= 11; count++){
    saida += count + " ";
}
console.log(`${saida} Acabou!!`);*/


// exercicio 39 -->
/*let saida = ' ';
let count = 10;

while(count >= 3){
    saida += count + " ";
    count--;
}

console.log(`${saida} acabou!!`);*/


// Dever do video -->
/*let numeroA = 0;
let numeroB = 1;
let soma = 0;
let fibonacci = " ";

fibonacci += numeroA + " " + numeroB + " ";

for(let count = 1; count <= 15; count++){
    soma = numeroA + numeroB;
    fibonacci += soma + " ";

    numeroA = numeroB;
    numeroB = soma;
}

console.log(fibonacci);*/


// exercicio 40 -->
/*let saida = " ";
for(let count = 0; count <= 18; count++){
    saida += count + " ";
    count = count + 2;
}
console.log(saida + "Acabou!!");*/


// exercicio 41 -->
/*let saida = " ";
for(let count = 100; count >=0; count--){
    saida += count + " ";
    count = count - 4;
}
console.log(saida + "Acabou!!");*/


// exercicio 42 -->
/*let numero = entradaDados.question(`Digite um valor: `);
let saida = " ";

for(let count = 0; count <= Number(numero); count++){
    saida += count + " ";
}

console.log(saida + "Acabou!!");*/


// exercicio 43 -->
/*let saida = " ";

for(let count = 30; count >= 0; count--){
    if(count % 4 == 0){
        saida += "[" + count + "] "
    }else{
        saida += count + " ";
    }
}
console.log(saida);*/


// exercicio 44 -->
/*let contador = entradaDados.question(`Digite o valor inicial: `);
let quantidade = entradaDados.question(`Digite o valor Final: `);
let incremento = entradaDados.question(`Digite o valor do incremento: `);
let saida = "";

let count = Number(contador);
let quant = Number(quantidade);
let incre = Number(incremento);

while(count <= quant){
    saida += count + " ";
    count = count  + incre;
    contador++;
}
console.log(saida+" Acabou!!");*/


// exercicio 45 -->
/*let contador = entradaDados.question(`Digite o valor inicial: `);
let quantidade = entradaDados.question(`Digite o valor Final: `);
let incremento = entradaDados.question(`Digite o valor do incremento: `);
let saida = "";

function verificaNumero(){
    let count = Number(contador);
    let quant = Number(quantidade);
    let incre = Number(incremento);

    while(count <= quant){
        saida += count + " ";
        count = count  + incre;
        contador++;
    }
    return saida+" Acabou!!";
}

if(Number(contador) > Number(quantidade)){
    contador = entradaDados.question(`O numero inicial tem que ser maior que o Final: `);
    console.log(verificaNumero());
}else if(Number(contador) < Number(quantidade)){
    console.log(verificaNumero());
}*/


// exercicio 46 -->
/*let saida = "";
let soma = 0;
for(let count = 6; count <= 100; count += 2){
    saida += count + " + ";
    soma = count + soma
}
console.log(saida.slice(0, -2) + " = " + soma);*/


// exercicio 47 -->
/*let saida = "";
let soma = 0;

for(let count = 500; count >= 0; count -= 50){
    saida += count + " + ";
    soma = count + soma
}
console.log(saida.slice(0, -2) + " = " + soma);*/


// exercicio 48 -->
/*let digiteUmNumero = "";
let soma = 0;
let saida = "";
for(let count = 1; count <=7; count++){
    digiteUmNumero = entradaDados.question(`Digite o numero: `);
    saida += Number(digiteUmNumero) + " + ";
    soma = soma + Number(digiteUmNumero);
}
console.log(saida.slice(0, -2) + " = " + soma);*/


// exercicio 49 -->
/*let numeros = "";
let somaPar = 0;
let saidaPar = "";
let somaImpar = 0;
let saidaImpar = "";
for(let count = 1; count <= 6; count++){
    numeros = entradaDados.question("Digite um numero: ");
    if(numeros % 2 == 0){
        saidaPar += numeros + ",";
        somaPar = somaPar + 1;
    }else if(numeros % 2 == 1){
        saidaImpar += numeros + ",";
        somaImpar = somaImpar + 1;
    }
}

console.log(`Os números PAR Foram --> ${saidaPar} Totalizando --> ${somaPar} Números `);
console.log(`Os números Ímpar Foram --> ${saidaImpar} Totalizando --> ${somaImpar} Números `);*/


// exercicio 50 -->
/*let numeroSorteado;
let saida = "";
let somaMaior = 0;
let somaDividido = 0;
for(let count = 0; count <= 20; count++){
    numeroSorteado = Math.floor(Math.random() * 9) +1;
    saida += " (" + numeroSorteado + ") " 

    if(numeroSorteado > 5){
        somaMaior = somaMaior + 1;
    }else if(numeroSorteado % 3 == 0){
        somaDividido = somaDividido + 1;
    }
}
console.log(`Números Sorteados : ${saida}
Números maiores que cinco: ${somaMaior}
Números  Divisiveis por Três: ${somaDividido}`)*/


// exercicio 51 -->
/*let maior = Number.MIN_VALUE;
let menor = Number.MAX_VALUE;
let preco;
let valor;

for (let count = 1; count <= 8; count++) {
    preco = entradaDados.question("Digite o preco: ");
    valor = Number(preco);

    if(count === 1){
        maior = menor = valor;
    }else{

        if(valor > maior){
            maior = valor;
        }

        if(valor < menor){
            menor = valor;
        }
    }
}
console.log(`O maior preço foi ${maior} e o menor foi ${menor}`);*/


// exercicio 52 -->
/*let idade = "";
let soma = 0;
let maisvelho = 0;
let maiorIdade = 0;
let menorIdade = 0;
for(let count = 1; count <= 10; count++){
    idade = entradaDados.question(`Qual a sua idade: `);
    soma = soma + count;

    if(idade >= 18){
        maiorIdade = maiorIdade + 1;
    }else if(idade <= 5){
        menorIdade = menorIdade + 1;
    }

    if(maisvelho < idade){
        maisvelho = idade;
    }

}
let media = soma / 10;
console.log("A média de idade do grupo é: "+media);
console.log("Pessoas que tem mais de 18 anos: "+maiorIdade);
console.log("Pessoas que tem menos de 5 anos: "+menorIdade);
console.log("Maior idade lida: "+maisvelho);*/


// exercicio 53 -->
/*let idade = 0;
let sexo = "";
let homens = 0;
let idadeHomens = 0;
let mulheres = 0;
let idadeM = 0;
let soma = 0;
for(let count = 1; count <= 7; count++){
    idade = entradaDados.question(`Qual a sua idade: `);
    sexo = entradaDados.question(`Qual o seu sexo [M/F]: `);

    soma = soma + idade;

    if(sexo ==  "M"){
        homens = homens + 1;
        idadeHomens = idadeHomens + Number(idade);
    }else if(sexo = "F"){
        mulheres = mulheres + 1;
    }

    if(sexo == "F" && Number(idade) >= 20){
        idadeM = idadeM + 1;
    }

}

let mediaH = idadeHomens / homens;
let mediaGrupo = soma / 7;

console.log("Quantos homens foram cadastrados: "+homens.toFixed(0));
console.log("Quantas mulheres foram cadastradas: "+mulheres.toFixed(0));
console.log("A média de idade do grupo: "+mediaGrupo.toFixed(0));
console.log("A média de idade dos homens:  "+mediaH.toFixed(0));
console.log("Quantas mulheres tem mais de 20 anos: "+idadeM.toFixed(0));*/


// exercicio 54 -->
/*let soma = 0;
let mediaGrupo = 0;
let peso = 0;
let altura = 0;
let pessoasAcimaDoPeso = 0;
let pessoasBaixas = 0;
let pessoasAltas = 0;

for(let count = 1; count <= 7; count++){
    altura = entradaDados.question("\nDigite altura: ");
    peso = entradaDados.question("Digite peso: ");

    soma = soma + Number(altura);

    if(peso >= 90){
        pessoasAcimaDoPeso = pessoasAcimaDoPeso + 1;
    }

    if(altura <= 1.60 && peso <= 50){
        pessoasBaixas = pessoasBaixas + 1;
    }else if(altura >= 1.90 && peso >= 100){
        pessoasAltas = pessoasAltas + 1;
    }
}

mediaGrupo = soma / 7;

console.log("\nMedia do grupo: " + mediaGrupo);
console.log("Pessos que pesam mais de 90kg: " + pessoasAcimaDoPeso);
console.log("Pessoa que pesam menos de 50kg e medem menos que 1.60m: " + pessoasBaixas);
console.log("Pessoa que pesam mais de 100kg e medem mais que 1.90m: " + pessoasAltas);*/


// exercicio 55 -->
/*let numeroEscolhido = Math.floor(Math.random() * 4) + 1;
let numeroUsuario = " ";
let count = 1;

// Funcao que verifica digito
function verificaNumero(){
    numeroUsuario = entradaDados.question(`\nDigito invalido, seu numero deve estar entre 1 a 5: `);
    return numeroEscolhido;
}

console.log(`\n---------- Acerte o Número ----------`);

do{
    numeroUsuario = entradaDados.question(`\nChute um numero de 1 a 5: `);

    if(numeroUsuario > 5 || numeroUsuario < 1 || numeroUsuario == ""){

        verificaNumero();
        if(numeroUsuario != numeroEscolhido && count < 2){
            console.log(`Número errado Tente novamente!`);
        }else if(numeroUsuario == numeroEscolhido){
            console.log(`Parabéns você acertou!`)
            break;
        }

    } else if(numeroUsuario != numeroEscolhido && count < 3){
        console.log(`Número errado Tente novamente!`);
    }else if(numeroUsuario == numeroEscolhido){
        console.log(`Parabéns você acertou!`)
        break;
    }
    
    count++;
}while(count <= 3)

if(numeroUsuario != numeroEscolhido){
    console.log(`Suas chances acabaram o número correto era ${numeroEscolhido}`);
}*/


// exercicio 56 -->
/*console.log(`\n----------------Calculadora ---------------------\n`)
let n1 = 0;
let n2 = 0;
let soma = 0;
do{
    n1 = entradaDados.question(`Digite um numero: `);
    if(n1 == 1111){
        console.log(`Fim do Programa!`);
        break;
    }else{
        n2 = entradaDados.question(`Digite um numero: `);
        soma = Number(n1) + Number(n2);
    }
    console.log(`A soma de ${n1} + ${n2} = ${soma}\n`);
}while(true)*/


// exercicio 57 -->
/*console.log(`\n---------- Calculadora ----------\n`)

let sexo = "";
let salario = 0;
let salarioMasculino = 0;
let salarioFeminino = 0;
let continuar = "";

do{
    sexo = entradaDados.question(`\nDigite seu sexo [F/M]: `);
    salario = entradaDados.question(`Digite o salario pago: `);

    if(sexo.toUpperCase() == "M"){
        salarioMasculino = salarioMasculino + Number(salario);
    }else if(sexo.toUpperCase() == "F"){
        salarioFeminino = salarioFeminino + Number(salario);
    }

    continuar = entradaDados.question(`\nDeseja continuar [S/N]: `);

}while(continuar.toUpperCase() != "N")

if(continuar.toUpperCase() == "N"){
    console.log(`O total de salário pago ao sexo Masculino foi de ${salarioMasculino} Reais.`);
    console.log(`O total de salário pago ao sexo Feminino foi de ${salarioFeminino} Reais.`);
}*/


// exercicio 58 -->
/*let idade = 0, soma =0, quantidade = 0, media =0;
while(true){
    idade = entradaDados.question(`Digite sua idade: `);
    if(idade == 999){
        console.log(`\nFim do progrma!`)
        break;
    }
    soma = soma + Number(idade);
    quantidade = quantidade + 1;
    media = soma / quantidade;
}
console.log(`A quantidade de pessoas na sala é de ${quantidade} e a soma entre elas é de ${soma} e sua média é de ${media.toFixed(0)}`)*/


// exercicio 59 -->
/*let sexo = "", idade = 0, maiorIdade = Number.MIN_VALUE, homens = 0, soma = 0, cont = "", media = 0, menorIdade = Number.MAX_VALUE;
while(true){
    sexo = entradaDados.question(`Digite sua sexo [M/F]: `);
    idade = entradaDados.question(`Digite sua idade: `);
    if(maiorIdade < idade){
        maiorIdade = idade;
    }

    if(sexo.toUpperCase() == "M"){
        soma = soma + Number(idade);
        homens = homens + 1;
    }

    if(sexo.toUpperCase() == "F" && idade < menorIdade){
        menorIdade = idade;
    }

    media = soma / homens;

    cont = entradaDados.question(`Digite [S/N] para continuar ou nao: `);
    if(cont == "N"){
        console.log(`Fim do Programa!`);
        break;
    }
}
console.log(`\nmaior idade lida foi ${maiorIdade}`);
console.log(`Homens cadastrados ${homens}`);
console.log(`Idade da mulher mais jovem ${menorIdade}`);
console.log(`A media de idade entre homens ${media.toFixed(0)}`);*/


// exercicio 60 -->
/*let nome = "", sexo = "", idade = "", continuar = "", maiorIdade = Number.MIN_VALUE, menorIdade = Number.MAX_VALUE, nomeMaisVelho = "", nomeMaisNovo = "", homenMaisTrinta = 0, mulherMaisDezoito = 0, soma = 0, media = 0, cont = 0;
while(true){
    nome = entradaDados.question(`\nDigite seu nome: `);
    sexo = entradaDados.question(`Digite sua sexo [M/F]: `);
    idade = entradaDados.question(`Digite seu idade : `);

    soma = soma + Number(idade);

    cont = cont + 1;

    if(maiorIdade < Number(idade)){
        nomeMaisVelho = nome;
        maiorIdade = idade;
    }

    if(sexo.toLocaleUpperCase() == "F" && menorIdade > Number(idade)){
        nomeMaisNovo = nome;
    }

    if(sexo.toUpperCase() == "M" && Number(idade) >= 30){
        homenMaisTrinta = homenMaisTrinta + 1;
    }

    if(sexo.toUpperCase() == "F" && Number(idade) >= 18){
        mulherMaisDezoito = mulherMaisDezoito + 1;
    }
    
    media = soma / cont;

    continuar = entradaDados.question(`Deseja continuar [Sim] ou [Nao]: `);

    if(continuar.toUpperCase() == "NAO"){
        console.log(`Fim Programa!`);
        break;
    }
}

console.log(`Nome da pessoa mais velha é ---> ${nomeMaisVelho}.
Nome da mulher mais jovem é ---> ${nomeMaisNovo}.
A média de idade do grupo é ---> ${media}.
Homens com mais de 30 anos são ---> ${homenMaisTrinta}
Mulheres com mais de 18 anos são ---> ${mulherMaisDezoito}`);*/


// exercicio 61 -->
/*let count = 0, saida = "";
while(count <= 30 ){
    saida += count + " ";
    count = count + 3;
}
console.log(saida + "Acabou!")*/


// exercicio 62 -->
/*let idade = 0, soma = 0, media = 0, maisDeVinteUm = 0, count = 0, continuar = "";
while(true){
    idade = entradaDados.question(`\nDigite sua idade: `);
    soma = soma + Number(idade);    
    count = count + 1;

    if(Number(idade) >= 21){
        maisDeVinteUm = maisDeVinteUm + 1;
    }

    media = soma / count;
    continuar = entradaDados.question(`Deseja continuar [s/n]: `);

    if(continuar.toLocaleLowerCase() == "n"){
        console.log(`\nFim Programa!`);
        break;
    }
}

console.log(`Total Idade ${count}.
Media entre as idades ${media}.
Pessoas com mais de 21 anos ${maisDeVinteUm}.`)*/


// exercicio 63 -->
/*let soma = 0, numero = 0, verifica = "S", menorValor = Number.MAX_VALUE, valorPar = 0, media = 0, contagem = 0;
while(verifica.toUpperCase() == "S"){
    numero = entradaDados.question(`Digite um numero: `);

    soma = soma + Number(numero);
    contagem = contagem + 1;

    if(Number(numero) < menorValor){
        menorValor = numero;
    }
    
    if(Number(numero) % 2 == 0){
        valorPar = valorPar + 1;
    }

    media = soma / contagem;
    verifica = entradaDados.question(`\nDeseja continuar [S/N]: `);
}

console.log(`\nO somatório entre todos os valores é ${soma}
O menor valor digitado é ${menorValor}
A média entre todos os valores é ${media}
Os valores são pares foram ${valorPar}`);*/


// exercicio 64 -->
/*let saida = "";
for(let count = 0; count <= 40; count += 5){
    saida += count + " ";
}
console.log(saida + "Acabou!!")*/


// exercicio 65 -->
/*let saida = "";
for(let count = 100; count >= 0; count -= 10){
    saida += count + " ";
}
console.log(saida + "Acabou!!")*/


// exercicio 66 -->
/*let saida = "", escolha = 0, soma = 0;
escolha = entradaDados.question(`escolha o numero da tabuada: `);
for(let count = 1; count <= 10; count ++){
    soma = count * Number(escolha);
    saida += count + " x " + Number(escolha) + " = " + soma + "\n";
}
console.log(saida);*/


// exercicio 67 -->
/*let saida = "";
for(let count = 0; count <= 9; count ++){
    saida += count + " ";
}
console.log(saida + "FIM!!")*/


// exercicio 68 -->
/*let sexo = "", peso = 0, mulher = 0, homens = 0, pesoMulher = 0, maiorPeso = 0, media = 0;
for(let count = 1; count <= 8; count ++){
    sexo = entradaDados.question(`\nDigite [M] para masculino [F] para feminino: `);
    peso = entradaDados.question(`Digite seu peso: `);

    if(sexo.toUpperCase() == "F"){
        mulher = mulher + 1;
        pesoMulher = pesoMulher + Number(peso);
        media = pesoMulher / mulher;
    }

    if(sexo.toUpperCase() == "M" && Number(peso) >= 100){
        homens = homens + 1;
    }

    if(sexo.toUpperCase() == "M" && maiorPeso < Number(peso)){
        maiorPeso = Number(peso);
    } 
}

console.log(`\nQuantas mulheres foram cadastradas: ${mulher}
Quantos homens pesam mais de 100Kg: ${homens}
A média de peso entre as mulheres: ${media}
O maior peso entre os homens: ${maiorPeso}`)*/


// exercicio 69 -->
/*let termoUm = 0, razao = 0, saida = "", pa = 0, soma = 0;
termoUm = Number(entradaDados.question(`Termo: `));
razao = Number(entradaDados.question(`Razao: `));
for(let count = 1; count <= 10; count ++){
    pa = termoUm + razao;
    saida += pa + " + ";

    termoUm = pa;
    soma = soma + pa;
}
console.log(saida + " = " + soma);*/


// exercicio 70 -->
/*let saida = "", a = 0, b = 1, c = 0;;
saida += a + " " + b + " ";
for(let count = 1; count <= 10; count ++){
    c = a + b;
    saida += c + " ";

    a = b;
    b = c;
}
console.log(saida + "... FIM!");*/


// exercicio 71 -->
/*let vetor = [];
let ler = 0;

for(let i = 0; i <= 7; i++){
    ler = Number(entradaDados.question(`Digite um numero para o vetor: `));
    vetor[i] = ler;
}

let saida = "";

for(let count = 0; count <= 7; count ++){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// exercicio 72 -->
/*let vetor = [];
let soma = 0;

for(let i = 0; i <= 9; i ++){
    vetor[i] = soma + 5;
    soma = soma + 5;
}

let saida = "";

for(let contador = 0; contador <= 9; contador ++){
    saida += "[" + vetor[contador] + "] ";
}
console.log(saida);*/


// exercicio 73 -->
/*let vetor = [];
let soma = 9

for(let i = 0; i <= 9; i++){
    vetor[i] = soma;
    soma = soma - 1;
}

let saida = "";

for(let count = 0; count <= 9; count++){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// exercicio 74 -->
/*let vetor = [];

for(let i = 0; i <= 9; i++){
    if(i % 2 == 0){
        vetor[i] = 5;
    }else{
        vetor[i] = 3;
    }
}

let saida = "";

for(let count = 0; count <= 9; count++){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// exercicio 75 -->
/*let vetor = [];
let a = 0, b = 1, c = 0;

for(let i = 0; i <= 14; i++){
    c = a + b;
    vetor[i] = c;

    a = b;
    b = c
}

let saida = "";

for(let count = 0; count <= 14; count++){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// exercicio 76 -->
/*let vetor = [];
let aleatorio = 0;

for(let i = 0; i <= 7; i++){
    aleatorio = Math.floor(Math.random() * 100) + 1;
    
    vetor[i] = aleatorio;
}

let saida = "";

for(let count = 0; count <= 7; count++){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// exercicio 77 -->
/*let vetor = [];
let nomes = "";

for(let i = 1; i <= 7; i++){
    nomes = entradaDados.question(`Digite seu nome: `);
    vetor[i] = nomes;
}

let saida = "";

for(let count = 7; count >= 1; count--){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// exercicio 78 -->
/*let vetor = [];
let numeros = 0;

for(let i = 1; i <= 15; i++){
    numeros = Number(entradaDados.question(`Numero: `));

    vetor[i] = numeros;
}

let saida = "";
let posicao = "";

for(let count = 1; count <= 15; count++){
    saida += "\n[" + vetor[count] + "] ";
    if(vetor[count] % 10 == 0){
        posicao += count + " - ";
    }
}
console.log(saida);
console.log(`Os numeros divisiveis por 10 se encontra nas posições ${posicao.slice(0, -3)}`);*/


// exercicio 79 -->
/*let vetor = [];
let numeros = 0;

for(let i = 1; i <= 15; i++){
    numeros = Number(entradaDados.question(`Numero: `));

    vetor[i] = numeros;
}

let saida = "";
let posicao = "";

for(let count = 1; count <= 15; count++){
    saida += "\n[" + vetor[count] + "] ";
    if(vetor[count] % 2 == 0){
        posicao += count + " - ";
    }
}
console.log(saida);
console.log(`Os numeros PARES se encontra na posição: ${posicao.slice(0, -3)}`);*/


// Dever do Video -->
/*let vetor = [];
let numero = 0;

for(let i = 1; i <= 4; i++){
    numero = Number(entradaDados.question(`Digite um numero: `));
    vetor[i] = numero;
}
let aux = 0;

for(let i = 1; i <= 3; i++){
    for(let j = i + 1; j <= 4; j++){
        if(vetor[i] > vetor[j]){
            aux = vetor[i];
            vetor[i] = vetor[j];
            vetor[j] = aux;
        }
    }
}

let saida = "";

for(let count = 1; count <= 4; count++){
    saida += "[" + vetor[count] + "] ";
}
console.log(saida);*/


// Dever do video -->
/*let times = [];
let nome = "";

console.log("---------------------------");
console.log("   CAMPEONATO BRASILEIRO   ");
console.log("---------------------------");

for(let i = 0; i <= 2; i++){
    nome = entradaDados.question(`Nome do Time: `);
    times[i] = nome;
}

let saida = "";

for(let i = 0; i < 3; i++){
    for(let j = 0; j < 3; j++){
        if(times[i] !== times[j]){
            saida += "\n" + times[i].padEnd(15, " ") + "[] VS []".padEnd(15, " ") + times[j];
        }
    }
}

console.log(saida);*/


// Dever do video -->
/*console.log("--------------------------------");
console.log("        CADASTRO RESPOSTA       ");
console.log("--------------------------------\n");

let gabarito = [];
let resProva = "";

for(let i = 1; i <= 5; i++){
    resProva =  entradaDados.question(`Digite o gabarito: `);
    gabarito[i] = resProva;
}

let alunos = [];
let nota = [];
let pontos = 0;
let media = 0;
let soma = 0
let nome = "";
let respAluno = "";


for(let i = 1; i <= 3; i++){
    console.log("\n\n--------------------------------");
    console.log(`           Aluno [${i}]        `);
    console.log("--------------------------------\n");

    nome = entradaDados.question(`Nome aluno(a) : `);
    alunos[i] = nome;

    for(let j = 1; j <= 5; j++){
        console.log("--------------------------------");
        console.log(`Resposta -->                    `);
        respAluno = entradaDados.question(`Questao ${j}: `);

        if(respAluno == gabarito[j]){
            pontos = pontos + 2;
        }
    }

    nota[i] = pontos;
    soma = soma + pontos;
    media = soma / 3;
    pontos = 0;
}
let saida = "";

for(let i = 1; i <= 3; i++){
    saida += "\n" + alunos[i].padEnd(12, " ") + "" + nota[i].toFixed(2);
}

console.log(`\n\nNotas Finais`);
console.log("--------------------------------");
console.log(saida);
console.log("--------------------------------");
console.log(`Media da Turma: ${media.toFixed(0)}`);*/


// Dever do video -->
/*let cadeiras = ["B1","B2","B3","B4","B5","B6","B7","B8","B9","B10"];
let cadeirasReservadas = [];
let saida = "";

for(let i = 0; i < cadeiras.length; i++){
    saida += "[ " + cadeiras[i] + " ] ";
}

console.log(saida);
console.log(`-----------------------------------------------------------------------\n`);

let reserva = "";
let entrada = "";
let count = "S";

while(count.toUpperCase() == "S"){

    reserva = entradaDados.question(`Reserve sua cadeira: `);

    if(cadeirasReservadas.includes(reserva)){
        console.log(`\nEssa cadeira já foi reservada, Escolha outra `);
        console.log(`-----------------------------------------------------------------------\n`);
        continue;
    }


    for(let i = 0; i < cadeiras.length; i++){
        
        if(reserva == cadeiras[i]){
            cadeirasReservadas.push(reserva);
            cadeiras[i] = "---";
        }
        entrada += "[" + cadeiras[i] + "] ";
    }


    console.log("\n" + entrada);
    console.log(`Cadeira ${reserva} reservada!`);
    console.log(`-----------------------------------------------------------------------`);

    entrada = "";

    count = entradaDados.question(`Deseja continuar [S/N]: `)
}*/


// exercicio 80 -->
/*let vetor = [];
let numeroDaSorte = 0;
let numeroChave = 0; 
let saida = "";
let totalChaves = 0;

numeroChave = Number(entradaDados.question(`Tente sua sorte, digite um numero de 1 a 15: `));

for(let i = 0; i < 29; i++){

    numeroDaSorte = Math.floor(Math.random() * 15) + 1;
    vetor[i] = numeroDaSorte;

    if(numeroChave == vetor[i]){
        saida += i + " - ";
        totalChaves = totalChaves + 1;
    }
}

console.log(`Sua chave foi encontrada na posição (${saida.slice(0, -2)}) e ela foi repitida ${totalChaves}`);*/


// exercicio 81 -->
/*let idades = [];
let idade = "";
let media = 0;
let soma = 0;
let posicaoMaior = 0;
let maiorIdade = 0;
let saida = "";

for(let i = 0; i < 7; i++){
    idade = Number(entradaDados.question(`Digite sua idade: `));

    soma = soma + idade;
    idades[i] = idade;
    
    if(idade >= 25){
        saida += i + " ";
    }

    if(idade > maiorIdade){
        maiorIdade = idade;
        posicaoMaior = i;
    }

    media = soma / idades.length;
}

console.log(`Qual é a média de idade das pessoas cadastradas: ${media}
Em quais posições temos pessoas com mais de 25 anos: ${saida}
Qual foi a maior idade digitada: ${maiorIdade}
Em que posições digitamos a maior idade: ${posicaoMaior}`);*/


// exercicio 82 -->
/*let notas = [];
let minhasNotas = 0, soma = 0, media = 0, maiorNota = 0, posicao = 0, acimaDaMedia = 0;
for(let i = 0; i < 10; i++){
    minhasNotas = Number(entradaDados.question(`Digite sua nota: `));
    notas[i] = minhasNotas;

    soma = soma + minhasNotas;
    media = soma / notas.length;

    if(minhasNotas > maiorNota){
        maiorNota = minhasNotas;
        posicao = i;
    }

}

for(let i = 0; i < 10; i++){
    if(notas[i] > media){
        acimaDaMedia = acimaDaMedia + 1; 
    }
}

console.log(`\na) Qual é a média da turma: ${media.toFixed(0)}
b) Quantos alunos estão acima da média da turma: ${acimaDaMedia}
c) Qual foi a maior nota digitada: ${maiorNota}
d) Em que posições a maior nota aparece: ${posicao}`);*/


// exercicio 83 -->
/*let vetor = [];
let numero = 0;
let saida = "";

for(let i = 0; i < 20; i++){
    numero = Math.floor(Math.random() * 99) +1;
    vetor[i] = numero;

    saida += "[" + vetor[i] + "]";
}

console.log("\n-------------------------------------------------------------------------------------------------------");
console.log("\nNumeros fora de ordem: " + saida);
console.log("-------------------------------------------------------------------------------------------------------");

let aux = 0;

for(let i = 0; i <= 19; i++){
    for(let j = i + 1; j <= 20; j++){
        if(vetor[i] > vetor[j]){
            aux = vetor[i];
            vetor[i] = vetor[j];
            vetor[j] = aux;
        }
    }
}

saida = "";

for(let i = 0; i < vetor.length; i++){
    saida += "[" + vetor[i] + "]";
}
console.log("\n-------------------------------------------------------------------------------------------------------");
console.log("\nNumeros em ordem: " + saida);
console.log("-------------------------------------------------------------------------------------------------------");*/


// exercicio 84 -->
/*let nome = [];
let idade = [];

let nomes = "";
let idades = "";
let saida = "";

for(let i = 0; i < 9; i++){
    nomes = entradaDados.question(`\nDigite seu nome: `);
    nome[i] = nomes;

    idades = Number(entradaDados.question(`Digite seu idade: `));
    idade[i] = idade;

    if(idades < 18){
        saida += "NOME: "+ nomes.padEnd(20, " ") + "IDADE: " + idades + "\n";
    }
}
console.log(`\n------------- Menor de idade -------------`)
console.log(saida)*/


// exercicio 85 -->
/*let nome = [];
let sexo = [];
let salario = [];

let nomes = "";
let sexos = "";
let salarios = "";

for(let i = 0; i <= 4; i++){
    nomes = entradaDados.question(`\nDigite seu nome: `);
    nome[i] = nomes;

    sexos = entradaDados.question(`Digite seu sexo [M/F]: `);
    sexo[i] = sexos;

    salarios = Number(entradaDados.question(`Digite seu salario: `));
    salario[i] = salarios;
}

let saida = "";

for(let i = 0; i <= 4; i++){
    if(sexo[i] == "F" && salario[i] >= 5000){
        saida += "\nNome: " + nome[i] + " Sexo: " + sexo[i] + " Salário: " + salario[i] + "\n";
    }
}

console.log(saida);*/


// exercicio 86 -->
/*function gerador(mensagem){
    mensagem = "+-------=======------+\n" + mensagem.padStart(16, " ") + "\n+-------=======------+";
    return mensagem;
}
let frase = entradaDados.question(`Digite uma frase: `);
console.log(gerador(frase));*/


// exercicio 87 -->
/*function gerador(mensagem){
    mensagem = "+-------=======------+\n" + mensagem.padStart(16, " ") + "\n+-------=======------+";
    return mensagem;
}
let frase = entradaDados.question(`Digite uma frase: `);
console.log(gerador(frase));*/


// exercicio 88 -->
/*let saida = "";

function gerador(mensagem, count){

    saida  += "\n+-------=======------+\n";

        for(let i = 1; i <= count; i++){
            saida  += mensagem.padStart(20, " ") + "\n";
        }
    saida  += "+-------=======------+";

    return mensagem;
}
gerador("Aprendendo Portugol", 3);
console.log(saida)*/


// exercicio 89 -->
/*let saida = "";

function gerador(mensagem, escolha, count){

    if(escolha == 1){

        saida  += "\n+-------=======------+\n";

        for(let i = 1; i <= count; i++){
            saida  += mensagem.padStart(20, " ") + "\n";
        }
        saida  += "+-------=======------+";

    }else if(escolha == 2){

        saida  += "\n~~~~~~~~:::::::~~~~~~~\n";

        for(let i = 1; i <= count; i++){
            saida  += mensagem.padStart(20, " ") + "\n";
        }
    
        saida  += "~~~~~~~~:::::::~~~~~~~";

    }else if(escolha == 3){

        saida  += "\n<<<<<<<------->>>>>>>\n";

        for(let i = 1; i <= count; i++){
            saida  += mensagem.padStart(20, " ") + "\n";
        }
    
        saida  += "<<<<<<<<------->>>>>>>";

    }

    return mensagem;
}

gerador("Aprendendo Portugol", 3, 2);
console.log(saida)*/


// exercicio 90 -->
/*function somador(a,b,c){
    c = a + b;
    return c;
}
let x = 4;
let y = 3
somador(x, y,);
console.log(somador(x, y));*/


// exercicio 91 -->
/*function maior(a,b){
    if(a > b){
        return a;
    }else if(a < b){
        return b
    }else if(a == b){
        return "Os valores são iguais";
    }
}

let x = 4;
let y = 4;

maior(x, y,);
console.log(maior(x, y));*/


// exercicio 92 -->
/*function maior(a){
    if(a % 2 == 0){
        return "Par";
    }else{
        return "Impar"
    }
}

let x = 5;

maior(x,);
console.log(maior(x));*/


// exercicio 93 -->
/*let saida= "";
function contador(inicio, fim, incremento){
    for(let i = inicio; i <= fim; i += incremento){
        saida += i + " >> "; 
    }
    saida += "Fim";
    return saida
}

let a = 5;
let b = 100;
let c = 5;

contador(a,b,c);
console.log(saida);*/


// exercicio 94 -->
/*let saida= "";
function fibonacci(x,y,z,fim){

    saida += x + " >> " + y + " >> ";

    for(let i = 0; i <= fim; i ++){
        z = x + y;
        saida += z + " >> ";

        x = y;
        y = z;
    }
    saida += "Fim";
    return saida
}

let a = 0;
let b = 1;
let c = 0;

fibonacci(a,b,c,20);
console.log(saida);*/


// exercicio 95 -->
/*function somador(a,b,c){
    c = a + b;
    return c;
}
let x = 4;
let y = 3
somador(x, y,);
console.log(somador(x, y));*/


// exercicio 96 -->
/*function media(soma,n1,n2,media){
    soma = n1 + n2;
    media = soma / 2;

    return media;
}
let x = 8;
let y = 8
let s = 0;
let m = 0;
console.log(media(s,x,y,m));*/


// exercicio 97 -->
/*function maior(a,b,c){
    if(a > b && a > c){
        return "A é maior";
    }else if(b > a && b > c){
        return "B é maior"
    }else if(c > b && c > a){
        return "C é maior";
    }else{
        return "Os valores são iguais";
    }
}

let x = 4;
let y = 4;
let z = 4;
console.log(maior(x, y,z));*/


// exercicio 98 -->
/*let saida = "";
let soma = 0;
function superSomador(ini,fim){

    for(let i = ini; i <= fim; i++){
        saida += i + " + "
        soma = soma + i;
    }
}

let a = 1;
let b = 6;
superSomador(a,b);
console.log(saida.slice(0, -2) + "= " + soma);*/


// exercicio 99 -->
/*let saida = "";
function superSomador(fim, x){

    for(let i = 1; i <= fim; i++){
        saida += x + " * "
        soma = soma * x;
    }
}
let soma = 1;
let f = 3;
let b = 5;
superSomador(f, b);
console.log(saida.slice(0, -2) + "= " + soma);*/


// exercicio 100 -->
function media(soma,n1,n2,media){
    soma = n1 + n2;
    media = soma / 2;

    return media;
}

let x = 8;
let y = 5
let s = 0;
let m = 0;
let nota = media(s,x,y,m);

function aprovado(passou){

    if(myNota > nota){
        return "Aprovado!";
    }else if(myNota == nota){
        return "Recuperacao!";
    }else if(myNota < nota){
        return "Reprovado!";
    }
}

let myNota = 7;
console.log(aprovado(myNota));