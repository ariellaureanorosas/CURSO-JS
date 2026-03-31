//Escopo léxico no JavaScript é a regra em que o acesso às variáveis é determinado pelo local onde elas são declaradas no código, não por onde a função é executada.

const nome = "Ariel";

function falaNome() {
  const nome = "Rosas";
  console.log(nome);
}

function usaFalaNome() {
  falaNome();
}

usaFalaNome();
