const ultimoAcesso = new Date ('2025/02/25 15:42:00');
const dataAtual = new Date();
const ultimoTime = ultimoAcesso.getTime();
const timeAtual = dataAtual.getTime();

const diferenca = timeAtual - ultimoTime;


const hora = dataAtual.getHours();
const millisegundosHora = 1000 * 60 * 60;
const millisegundosDia = millisegundosHora * 24;


if(diferenca > millisegundosHora && diferenca < millisegundosDia){
    console.log("Você está ausente á Horas!");
}else if(diferenca > millisegundosDia){
    console.log("Você está ausente à Dias!");
}else{
    console.log("Que bom que ainda está aqui!");
}

let msg = " ";

if(hora < 6 || hora > 18){
    msg += "Boa noite";
}else if(hora > 6 && hora < 12){
    msg += "Bom dia";
}else{
    msg += "Boa tarde";
}

console.log(msg);






