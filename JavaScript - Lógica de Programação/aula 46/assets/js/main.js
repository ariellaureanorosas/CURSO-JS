// ========== SELEÇÃO DE ELEMENTOS DO HTML ==========
// Pega o elemento input onde o usuário digita a tarefa
const inputTarefa = document.querySelector("#input-nova-tarefa");
// Pega o botão para adicionar a tarefa
const btnTarefa = document.querySelector("#btn-add-tarefa");
// Pega a lista (ul) onde as tarefas vão aparecer
const tarefas = document.querySelector("#tarefas");

// ========== FUNÇÃO: CRIAR ELEMENTO <li> ==========
// Esta função cria um novo elemento <li> (item de lista) vazio
// Ela não faz muita coisa sozinha, mas é reutilizável
function criaLi() {
  const li = document.createElement("li"); // Cria um <li> novo na memória
  return li; // Retorna o <li> para usar em outro lugar
}

// ========== FUNÇÃO: CRIAR TAREFA E ADICIONAR À LISTA ==========
// Esta é a função principal que adiciona uma nova tarefa
// Recebe o texto da tarefa como parâmetro (input)
function criaTarefa(input) {
  const li = criaLi(); // Cria um novo <li> chamando a função criaLi()
  li.innerText = input; // Coloca o texto da tarefa dentro do <li>
  tarefas.appendChild(li); // Adiciona o <li> dentro da <ul> no HTML
  criaBotaoApagar(li); // Cria e adiciona o botão "Apagar" dentro do <li>
  limpaInput(); // Limpa o input para o usuário digitar outra tarefa
  salvarTarefas(); // Salva a tarefa no localStorage (memória do navegador)
}

// ========== EVENT LISTENER: CLIQUE NO BOTÃO ADICIONAR ==========
// Quando o usuário clica no botão, esta função é executada
btnTarefa.addEventListener("click", () => {
  // Se o input está vazio, não faz nada (return interrompe a função)
  if (!inputTarefa.value) return;
  // Se tem texto, chama criaTarefa passando o valor do input
  criaTarefa(inputTarefa.value);
});

// ========== FUNÇÃO: LIMPAR E FOCAR NO INPUT ==========
// Esta função limpa o campo de texto depois que a tarefa é adicionada
function limpaInput() {
  inputTarefa.value = ""; // Remove o texto do input (deixa vazio)
  inputTarefa.focus(); // Coloca o cursor no input novamente (para digitar a próxima)
}

// ========== EVENT LISTENER: TECLA ENTER NO INPUT ==========
// Permite que o usuário pressione Enter para adicionar a tarefa
// Em vez de clicar no botão
inputTarefa.addEventListener("keypress", (evento) => {
  // Verifica se a tecla pressionada foi Enter
  if (evento.key === "Enter") {
    // Se o input está vazio, não faz nada
    if (!inputTarefa.value) return;
    // Se tem texto, chama criaTarefa
    criaTarefa(inputTarefa.value);
  }
});
// ========== FUNÇÃO: CRIAR BOTÃO APAGAR ==========
// Esta função cria um botão "Apagar" e adiciona ao <li>
// Recebe um elemento <li> como parâmetro
function criaBotaoApagar(li) {
  li.innerText += " "; // Adiciona um espaço entre o texto e o botão
  // Cria um novo elemento <button>
  const botaoApagar = document.createElement("button");
  botaoApagar.innerText = "Apagar"; // Coloca o texto "Apagar" no botão
  botaoApagar.setAttribute("class", "apagar"); // Adiciona a classe "apagar" (para usar no CSS)
  botaoApagar.setAttribute("title", "Apagar essa tarefa"); // Adiciona o tooltip (mensagem ao passar mouse)
  li.appendChild(botaoApagar); // Adiciona o botão dentro do <li>
}

// ========== EVENT LISTENER: CLIQUE NO BOTÃO APAGAR ==========
// Monitora todos os cliques no documento
// Se o clique foi em um botão com classe "apagar", remove a tarefa
document.addEventListener("click", (evento) => {
  const elemento = evento.target; // Pega o elemento que foi clicado
  // Verifica se o elemento clicado tem a classe "apagar"
  if (elemento.classList.contains("apagar")) {
    elemento.parentElement.remove(); // Remove o <li> (elemento pai do botão)
    salvarTarefas(); // Salva as tarefas atualizadas no localStorage
  }
});

// ========== FUNÇÃO: SALVAR TAREFAS NO NAVEGADOR ==========
// Esta função pega todas as tarefas do HTML e salva no localStorage
// localStorage é como um "disco rígido" do navegador que persiste após fechar a página
function salvarTarefas() {
  // Pega todos os <li> da lista de tarefas
  const liTarefas = tarefas.querySelectorAll("li");
  // Cria um array vazio para armazenar o texto das tarefas
  const listaTarefas = [];

  // Percorre cada <li> e extrai o texto (sem o botão "Apagar")
  for (let tarefas of liTarefas) {
    let tarefaTexto = tarefas.innerText; // Pega todo o texto do <li>
    tarefaTexto = tarefaTexto.replace("Apagar", "").trim(); // Remove a palavra "Apagar" e espaços extras
    listaTarefas.push(tarefaTexto); // Adiciona o texto ao array
  }
  // Converte o array em texto JSON (formato que o localStorage aceita)
  const tarefasJSON = JSON.stringify(listaTarefas);
  // Salva o JSON no localStorage com a chave "tarefas"
  localStorage.setItem("tarefas", tarefasJSON);
}

// ========== FUNÇÃO: ADICIONAR TAREFAS SALVAS (QUANDO ABRE A PÁGINA) ==========
// Esta função é chamada quando a página carrega
// Ela recupera as tarefas que foram salvas antes e as coloca na lista
function adicionaTarefasSalvas() {
  // Pega as tarefas salvas no localStorage (ou null se não houver)
  const tarefas = localStorage.getItem("tarefas");
  // Converte o texto JSON de volta para um array JavaScript
  const listaDeTarefas = JSON.parse(tarefas);
  // Percorre cada tarefa e a adiciona à lista
  for (let tarefa of listaDeTarefas) {
    criaTarefa(tarefa); // Usa a mesma função para criar cada tarefa
  }
}
// Executa a função assim que o arquivo .js carrega
// Isto restaura as tarefas que estavam antes de fechar a página
adicionaTarefasSalvas();
