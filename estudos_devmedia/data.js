// Criando uma data...
console.log("Criando uma data\n\n".padStart(40, " "));
// Criar um objeto do tipo "Date" é bem simples, Primeiro criamos uma Variável.
// Em seguida atribuímos à ela uma instância do objeto do tipo "Date".
const dataAtual = new Date();

// Vai ser impresso a data atual do sistema.
console.log("\n"+dataAtual.toLocaleString()+"\n");


// Getters
console.log("Getters\n\n".padStart(40, " "));
// usando a variável "dataAtual" para explicar Getters.
// Quando utilizamos o método ".get" estamos usando o método Getter, esses são os métodos para o objeto "Date".
console.log("\nAno: " + dataAtual.getFullYear());
// Nométodo ".getMonth" devemos somar '+1' pois ele começa a contar do zero, ou seja, o mês começa em 0 e termina em 11.
console.log("\nMês: " + dataAtual.getMonth());
console.log("\nDia: " + dataAtual.getDate() );
console.log("\nHoras: " + dataAtual.getHours());
console.log("\nMinutos: " + dataAtual.getMinutes());
console.log("\nSegundos: " + dataAtual.getSeconds());
console.log("\nMilisegundos: " + dataAtual.getMilliseconds());
console.log("\nDias da Semana: " + dataAtual.getDay());

// Para cada método acima existe um similar para retornar os valores em UTC. 
console.log("\nAno: " + dataAtual.getUTCFullYear());
console.log("\nMês: " + dataAtual.getUTCMonth());
console.log("\nDia: " + dataAtual.getUTCDate() );
console.log("\nHoras: " + dataAtual.getUTCHours());
console.log("\nMinutos: " + dataAtual.getUTCMinutes());
console.log("\nSegundos: " + dataAtual.getUTCSeconds());
console.log("\nMilisegundos: " + dataAtual.getUTCMilliseconds());
console.log("\nDias da Semana: " + dataAtual.getUTCDay());

// Retornando um  Timestamp e o fuso horário.
// ".getTime()" - Retorna o timestamp da data.
console.log( dataAtual.getTime() ); 

// ".getTimezoneOffset()" -  Retorna em minutos a diferança de fuso Horário
console.log( dataAtual.getTimezoneOffset() );

// ".valueOf()" - Retorna o valor primitivo do objeto
console.log( dataAtual.valueOf() );

// Getters de conversão
console.log("Getters de conversão\n\n".padStart(40, " "));
// O objeto Date possui métodos que retornam uma string com a data completa diferente dos métodos getters que vimos anteriormente.

// exemplo:
// Data e Hora
console.log("\n"+ dataAtual.toString()); 

// Apenas a hora
console.log("\n"+ dataAtual.toTimeString()); 

// Apenas data
console.log("\n"+ dataAtual.toDateString()); 

// Os métodos "toLocaleString()", "toLocaleDateString()" e "toLocaleTimeString()" permitem retornar uma string personalizada.
// Podemos personalizar o retorno dos métodos através de dois parâmetros --> idioma e um objeto com a forma qu cada valor será declarado.

const data ={
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
};
console.log(dataAtual.toLocaleString('es', options));

const horas ={
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
};
console.log(dataAtual.toLocaleTimeString('en-US', horas));