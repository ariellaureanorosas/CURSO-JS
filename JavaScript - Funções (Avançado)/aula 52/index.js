// Função rand: Esta função gera um número aleatório entre os valores mínimo e máximo.
// Por padrão, min é 1000 e max é 3000. Isso é útil para criar atrasos variáveis.
function rand(min = 1000, max = 3000) {
  // Math.random() retorna um número decimal entre 0 e 1.
  // Multiplicamos pela diferença (max - min) e somamos min para ajustar o intervalo.
  const numero = Math.random() * (max - min) + min;
  // Math.floor arredonda o número para baixo, removendo as casas decimais, resultando em um inteiro.
  return Math.floor(numero);
}

// Função f1: Recebe uma "callback" (uma função que será chamada depois).
// Usa setTimeout para esperar um tempo aleatório antes de executar o código dentro.
function f1(callback) {
  setTimeout(() => {
    // console.log imprime uma mensagem no console do navegador ou Node.js.
    console.log("f1");
    // Se uma callback foi passada, ela é chamada aqui.
    if (callback) callback();
  }, rand()); // rand() fornece o tempo de espera em milissegundos (ms).
}

// Função f2: Similar a f1, mas imprime 'f2' e chama a callback passada.
function f2(callback) {
  setTimeout(() => {
    console.log("f2");
    if (callback) callback();
  }, rand());
}

// Função f3: Similar às anteriores, imprime 'f3'.
function f3(callback) {
  setTimeout(() => {
    console.log("f3");
    if (callback) callback();
  }, rand());
}

// Chamada inicial: Aqui começamos executando f1, passando callbackF1 como callback.
// Isso inicia uma sequência de funções sendo chamadas uma após a outra.
f1(callbackF1);

// callbackF1: Esta é uma função simples que chama f2 com callbackF2.
// É um exemplo de como callbacks permitem encadear ações.
function callbackF1() {
  f2(callbackF2);
}

// callbackF2: Chama f3 com callbackF3, continuando a cadeia.
function callbackF2() {
  f3(callbackF3);
}

// callbackF3: Esta é a função final na sequência, que imprime 'Olá Mundo!' no console.
// Ela é chamada após f3 terminar, encerrando a cadeia de ações.
function callbackF3() {
  console.log("Olá Mundo!");
}
