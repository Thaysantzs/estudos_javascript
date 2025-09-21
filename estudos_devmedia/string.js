// Convertendo strings para letras MAIÚCULAS USANDO "toUpperCase()" e Minúsculas usando "toLowerCase()".

let maiuscula = "flávia";
let minuscula = "FLÁVIA";

// "toUpperCase()" serve para deixar todas as letras da String Maiúsculas.
console.log(maiuscula.toUpperCase());

// "toLowerCase()" serve para deixar todas as letras da string Minúsculas.
console.log(maiuscula.toLowerCase());


// Outro exemplo: Cadastro de email.

let email_acesso = "thiago.santigo8@gmail.com";

let email_cadastro = "THIAGO.santigo8@gmail.com";

if(email_acesso.toLowerCase() == email_cadastro.toLowerCase()){
    console.log("\nFoi enviado um link de verificação para o email: "+email_acesso);
}else{
    console.log("\nEsse email não consta na base de dados.");
}

// Removendo espaços em branco do início e do final de uma string
// Para remover espaços em branco do início e do final da sua string basta usar o método "trim()".

let nome = "    Thiago  ";

console.log("\n"+nome.trim());

// Comparando dados com o método "trim()".

let cep_acesso = "  71692-604   ";
let cep_cadastro = "71692-604";


if(cep_acesso.trim() == cep_cadastro.trim()){
    console.log("\nOs CPES são iguais\n");
}else{
    console.log("Os CPES dão diferentes\n");
}


// Preenchendo strings com o método "padStart()" e "padEnd()".

let label_nome = "Nome:";
let valor_nome = "Jorge Luiz";

let label_profissao = "Profissão:";
let valor_profissao = "Professor";

let label_endereco = "Endereço:";
let valor_endereco = "Rua Cruzeiro do Sul";

// Utilizando o método "padEnd()" para adicionar 25 caracteres na string.
console.log( label_nome.padEnd(25, '.') + valor_nome );
// Utilizando o método "padEnd()" para adicionar 25 caracteres na string.
console.log( label_profissao.padEnd(25, '.') + valor_profissao );
// Utilizando o método "padEnd()" para adicionar 25 caracteres na string.
console.log( label_endereco.padEnd(25, '.') + valor_endereco +"\n");


// Substituindo partes de string utilizando "replace()".
// Quando necessário substituir uma string  dentro de um texto por outra substring, basta usar o método "replace()".

let txt = "Thiago gosta muito de usar JavaScript";

console.log("\n"+txt.replace("JavaScript", "JS"));

// Para utilizar o método "replace()" basta adicionar --> ".replace()" depois da variável, e colocar os parâmetros dentro dos "()" separados por "," --> no caso do exemplo --> .replace("JavaScripot", "JS").


// Retornando partes de string com o método "substring()".
// Para utilizar o metodo "substring()" basta adicionar --> ".substring()" depopis da variável e dentro dos "()" passar os parâmetros por exemplo --> ".substring(6, 25)".
// Código de exemplo: --> 


let conteudo = "Neste artigo de JavaScript veremos como utilizar o método substring() para extrair uma sequência de caracteres de uma string.";
let tamanho_conteudo = conteudo.length;

if(tamanho_conteudo > 100){
    let txt = conteudo.substring(0, 97);
    txt += "...";

    console.log("\n"+txt);
}else{
    txt = conteudo
    console.log(txt);
}

// Procurando substring dentro de string utilizando "indexOf()"
// Para utilizar o "indexOf()" basta colocar o método ".indexOf" depois da variável passando os parâmetros dentro dos "()" --> ".indexOf("PALAVRA")".

let palavra_proibida = "passaporte falso";
let comentario = "Vendo PASSAPORTE FALSO";

comentario = comentario.trim();
comentario = comentario.toLowerCase();

if(comentario.indexOf(palavra_proibida) > -1){
    console.log("\nSeu comentário possui palavras proibidas.\n");
}else{
    console.log("\nComentário aprovado!\n");
    console.log(comentario)
}   


// Separando strings em partes com o método ".split()".

let paises = "Brasil Japão Irlanda Espanha Paris Chile";

// Usando o método ".split()" para separar a string paises.
// Dentro dos "()" usamos " " colchetes com um espaços dentro ou o caracter usado para quebrar a string (",").
let paises_array = paises.split(" ");

console.log(paises_array);

// Com o método ".split()" podemos acessar o indice do array criado. 

let frase_ana = "Ana é a nova aluna da classe"

let frase_array =  frase_ana.split(" ");

let array = frase_array[0]

// Nesse exemplo "Ana" está sendo retirado da string "frase_ana" pelo indice extraido do "array" criado pelo método ".split(" ")".
console.log("Olá "+array+", seja bem-vinda!")
