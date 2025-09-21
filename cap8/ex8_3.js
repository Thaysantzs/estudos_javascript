setInterval(() =>{
    const data = new Date();
    const hora = data.getHours();
    const min = data.getMinutes();
    const seg = data.getSeconds();
    console.log(`Atenção para o Horário: ${hora}:${min}:${seg}`)
}, 5000);