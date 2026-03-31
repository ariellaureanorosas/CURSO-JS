/*
===============================
🧠 OBJETOS EM JS (GUIA RÁPIDO)
===============================

🔍 EXPLORAR (ler dados do objeto)

Object.keys(obj)
// → retorna ARRAY com as CHAVES
// ex: {nome: "Ariel"} → ["nome"]

Object.values(obj)
// → retorna ARRAY com os VALORES
// ex: {nome: "Ariel"} → ["Ariel"]

Object.entries(obj)
// → retorna ARRAY de [chave, valor]
// PERFEITO pra loop com destructuring
// ex: {nome: "Ariel"} → [["nome", "Ariel"]]

------------------------------------------------

🔁 TRANSFORMAR / CLONAR

...spread
// → forma MODERNA de copiar ou juntar
// ex: {...obj} → cópia
// ex: {...a, ...b} → junta objetos

Object.assign(dest, obj)
// → forma ANTIGA de copiar/juntar
// ex: Object.assign({}, obj) → cópia

------------------------------------------------

🔒 PROTEGER

Object.freeze(obj)
// → congela o objeto (não pode alterar, adicionar ou remover)
// usado pra proteger dados importantes

------------------------------------------------

⚙️ CONTROLE AVANÇADO

Object.defineProperty(obj, "prop", { })
// → define UMA propriedade com controle total
// ex: writable: false (não pode alterar)
// ex: get/set (criar comportamento)

Object.defineProperties(obj, { })
// → define VÁRIAS propriedades de uma vez

Object.getOwnPropertyDescriptor(obj, "prop")
// → mostra configurações internas:
// writable, enumerable, configurable, get/set

------------------------------------------------

🔥 RESUMO MENTAL (DECISÃO RÁPIDA)

Ler objeto? → keys / values / entries  
Copiar/juntar? → spread  
Proteger? → freeze  
Controlar regra? → defineProperty  

===============================
*/

const produto = { nome: "Caneca", preco: 1.8 };
Object.defineProperty(produto, "nome", {
  writable: false,
  configurable: false,
});

console.log(Object.getOwnPropertyDescriptor(produto, "nome"));
console.log(Object.keys(produto))

for (let [chave, valor] of Object.entries(produto)) {
    console.log(chave, valor)
}

//const outraCoisa = produto | Ambas variaveis apontam para o mesmo endereço da memória

// const outraCoisa = {
//   ...produto,
//   materia: "Porcelana",
// };

const caneca = Object.assign({}, produto, { material: "Porcelana" }); // -> Copia um objeto sem apontar para o mesmo endereço na memória

// produto.nome = "Ariel";
// console.log(produto);
// console.log(caneca);
