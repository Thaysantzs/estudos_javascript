// Verifica data Range.
const verifica_data_range = (data,data_inicio_signo,data_fim_signo,tipo_comparacao) =>{
    if(tipo_comparacao == "and"){
        return( data >= data_inicio_signo && data <= data_fim_signo )
    }else if(tipo_comparacao == "or"){
        return( data >= data_inicio_signo || data <= data_fim_signo )
    }
}

// Imprime Signo.
const retorna_signos = (signos,data) => {
    let ano = data.getFullYear();

    for(const signo of signos){
        
        let data_inicio_signo = new Date(ano + "-" + signo["DataInicio"] + " 00:00:00");
        let data_fim_signo = new Date(ano + "-" + signo["DataFim"] + " 23:59:59");
        
        let tipo_comparacao = signo["DataInicio"] == "12-22" ? "or" : "and";

        if(verifica_data_range(data,data_inicio_signo,data_fim_signo,tipo_comparacao)){
            return signo["Nome"];
        }
    }
}


const somarNumeros = (num1, num2) =>{
    return num1 + num2;
}

export {retorna_signos, somarNumeros};