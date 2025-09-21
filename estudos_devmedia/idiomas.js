const cursos_idiomas = [
    {nome:"Ingles", preco: 2500, carga: 160},
    {nome:"Espanhol", preco: 1500, carga: 110},
    {nome:"Frances", preco: 3600, carga: 200},
    {nome:"Chines", preco: 5500, carga: 400},
    {nome:"Alemao", preco: 3800, carga: 230}
];

for(let propriedades of cursos_idiomas){

    let nome = propriedades.nome;
    let preco = propriedades.preco;
    let carga = propriedades.carga;

    let hora_aula = preco / carga;

    console.log("\nCurso: "+nome);
    console.log("Preco: "+preco);
    console.log("Carga: "+carga);
    console.log("Hora aula: "+hora_aula.toFixed(2)+"\n");
}

