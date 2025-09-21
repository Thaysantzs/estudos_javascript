import entrdaDados  from 'readline-sync';
let form = entrdaDados.question("Formula: ");
let abre = 0;
let fecha = 0;
for(const simbolo of form){
    if(simbolo == "("){
        abre++;
    }
    if(simbolo == ")"){
        fecha++;
    }
}
if(abre > fecha || fecha > abre){
    console.log("Fórmula incorreta!");
}else{
    console.log("Ok! Fórmula aceita...")
}