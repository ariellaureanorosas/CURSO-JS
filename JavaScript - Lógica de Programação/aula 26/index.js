//const tresHoras = 60*60*3*1000
//const umDia = 60*60*24*1000
//const data = new Date(0 + tresHOras - umDia); //01/01/1970 Timestamp unix ou época unix
//const data = new Date(2019, 3); a,m,d,h,M,s,ms
// const data = new Date('2026-02-27 23:22:50')
// console.log('dia', data.getDate());
// console.log('Mês', data.getMonth() + 1); // O JavaScript comeca a contar o mes pelo o mes 0 até o 11
// console.log('Ano', data.getFullYear());
// console.log('Hora', data.getHours());
// console.log('Minutos', data.getMinutes());
// console.log('Segundos', data.getSeconds());
// console.log('Milessimos', data.getMilliseconds() + 1); // começa do 0 Domingo, até o 6 que é sábado
// console.log('Dia da semana', data.getDay());
// console.log(data.toString());
// console.log(Date.now());

function formataData(data) {
  const dia = zeroAEsquerda(data.getDate());
  const mes = zeroAEsquerda(data.getMonth() + 1);
  const ano = zeroAEsquerda(data.getFullYear());
  const hora = zeroAEsquerda(data.getHours());
  const min = zeroAEsquerda(data.getMinutes());
  const seg = zeroAEsquerda(data.getSeconds());
  return `${dia}/${mes}/${ano} - Hora: ${hora}:${min}:${seg}`;
}

function zeroAEsquerda(numero) {
  return numero >= 10 ? numero : `0${numero}`;
}

const data = new Date();
const dataBrasil = formataData(data);
console.log(dataBrasil);
