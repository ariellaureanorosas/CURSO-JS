// try {
//   // È executada quando não há erro
//   console.log("abri um arquivo");
//   console.log("manipulei o arquivo e deu erro");
//   console.log("fechei um arquivo");

//   try {
//     console.log(b);
//   } catch (error) {
//     console.log("deu erro");
//   } finally {
//     console.log("Também sou finally");
//   }
// } catch (error) {
//   // È executada quando há erro
//   console.log("tratando erro");
// } finally {
//   // È executada sempre
//   console.log("FINALLY sempre sou executado");
// }

function retornaHora(data) {
  if (data && !(data instanceof Date)) {
    throw new TypeError("esperando instancia de Date");
  }
  if (!data) {
    data = new Date();
  }

  return data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

try {
  const data = new Date("01-01-1970 12:58:12");
  console.log(retornaHora(11));
} catch (error) {
  console.log(error);
} finally {
  console.log("tenha um bom dia");
}
