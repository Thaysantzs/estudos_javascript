import entradaDados from 'readline-sync';

console.log("\n-------------------- Farmacia --------------------");

let valorCompra = Number(entradaDados.question(`Valor da compra: `));
let numeroDeParcela = Math.floor(valorCompra / 20);
let parcela = numeroDeParcela == 0 ? 1 : numeroDeParcela > 6 ? 6 : numeroDeParcela;
let total = valorCompra / parcela;
console.log(`Pode pagar em ${parcela}x de R$${total.toFixed(2)}\n`);
