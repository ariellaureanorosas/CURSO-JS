// const data = new Date();
// const dataFormatada = formataData(data);
// //const mesFormatado = formataMes(data)
// const cabecalho = document.querySelector('#cabecalho')
// const html = enviarHtml(cabecalho)
// function enviarHtml(html) {
//     html.innerHTML = dataFormatada
// }

// function zeroAEsquerda(numero) {
//   return numero >= 10 ? numero : `0${numero}`;
// }

// function formataData(data) {
//   const diaSemana = diaSemanaTexto(data.getDay());
//   const dia = zeroAEsquerda(data.getDate());
//   const mes = formataMes(data.getMonth());
//   const ano = zeroAEsquerda(data.getFullYear());
//   const hora = `${zeroAEsquerda(data.getHours())}:${zeroAEsquerda(data.getMinutes())}`;
//   return `${diaSemana}, ${dia} de ${mes} de ${ano} - ${hora}`;
// }

// function diaSemanaTexto(data) {
//   const numeroData = data;
//   let textoDiaSemana;
//   switch (numeroData) {
//     case 0:
//       textoDiaSemana = "Domingo";
//       return textoDiaSemana;
//     case 1:
//       textoDiaSemana = "Segunda";
//       return textoDiaSemana;
//     case 2:
//       textoDiaSemana = "Terça";
//       return textoDiaSemana;
//     case 3:
//       textoDiaSemana = "Quarta";
//       return textoDiaSemana;
//     case 4:
//       textoDiaSemana = "Quinta";
//       return textoDiaSemana;
//     case 5:
//       textoDiaSemana = "Sexta";
//       return textoDiaSemana;
//     case 6:
//       textoDiaSemana = "Sábado";
//       return textoDiaSemana;
//     default:
//       return "Inválido";
//   }
// }

// function formataMes(data) {
//   const numeroMes = data;
//   let mesFormatado;
//   switch (numeroMes) {
//     case 0:
//       mesFormatado = "Janeiro";
//       return mesFormatado;
//     case 1:
//       mesFormatado = "fevereiro";
//       return mesFormatado;
//     case 2:
//       mesFormatado = "Março";
//       return mesFormatado;
//     case 3:
//       mesFormatado = "Abril";
//       return mesFormatado;
//     case 4:
//       mesFormatado = "Maio";
//       return mesFormatado;
//     case 5:
//       mesFormatado = "Junho";
//       return mesFormatado;
//     case 6:
//       mesFormatado = "Julho";
//       return mesFormatado;
//     case 7:
//       mesFormatado = "Agosto";
//       return mesFormatado;
//     case 8:
//       mesFormatado = "Setembro";
//       return mesFormatado;
//     case 9:
//       mesFormatado = "Outubro";
//       return mesFormatado;
//     case 10:
//       mesFormatado = "Novembro";
//       return mesFormatado;
//     case 11:
//       mesFormatado = "Dezembro";
//       return mesFormatado;
//     default:
//       return "Inválido";
//   }
// }

// OUTRA MANEIRA DE FAZER:
// const h1 = document.querySelector(".container #cabecalho");
// const data = new Date();

// NomeMes = (numeroMes) => {
//   const meses = [
//     "janeiro",
//     "fevereiro",
//     "março",
//     "abril",
//     "maio",
//     "junho",
//     "julho",
//     "agosto",
//     "setembro",
//     "outubro",
//     "novembro",
//     "dezembro",
//   ];
//   return meses[numeroMes];
// };

// NomeSemana = (numeroSemana) => {
//   const diaSemana = [
//     "domingo",
//     "segunda-feira",
//     "terça-feira",
//     "quarta-feira",
//     "quinta-feira",
//     "sexta-feira",
//     "sábado",
//   ];

//   return diaSemana[numeroSemana];
// };

// function zeroAEsquerda(numero) {
//   return numero >= 10 ? numero : `0${numero}`;
// }

// criaData = (data) => {
//   const diaSemana = data.getDay();
//   const numeroMes = data.getMonth();

//   const nomeDia = NomeSemana(diaSemana);
//   const nomeMes = NomeMes(numeroMes);

//   return (
//     `${nomeDia}, ${data.getDate()} de ${nomeMes} ` +
//     `de ${data.getFullYear()} ` +
//     `${zeroAEsquerda(data.getHours())}:${zeroAEsquerda(data.getMinutes())}`
//   );
// };

// h1.innerHTML = criaData(data)

//MANEIRA SIMPLIFICADA:
const h1 = document.querySelector('.container #cabecalho')
const data = new Date()
h1.innerHTML = data.toLocaleString('pt-BR', {dateStyle:'full', timeStyle: 'short'})

// const opcoes = {
//   dateStyle: 'full',
//   timeStyle: 'short'
// };

// h1.innerHTML = data.toLocaleString('pt-BR', opcoes)
