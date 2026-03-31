//Filter -> vai Sempre retornar um array com a mesma quantidade elementos ou menos
//Map -> Sempre vai ter o tamanho do array original
//Retorne os números maiores que 10
const numeros = [];
for (let index = 0; index < 20; index++) {
  numeros.push(Math.trunc(Math.random() * 100));
}

const numerosEmDobro = numeros.map((valor) => valor * 2);
// console.log(numerosEmDobro)

// function callbackFilter(valor, indice, array) {
//   return valor > 10;
// }

const numerosFiltrados = numeros.filter((valor, indice, array) => valor > 50);
// console.log(numerosFiltrados);

const pessoas = [
  { nome: "Luiz", idade: 62 },
  { nome: "Maria", idade: 23 },
  { nome: "Eduardo", idade: 55 },
  { nome: "Letícia", idade: 19 },
  { nome: "Rosana", idade: 32 },
  { nome: "Wallace", idade: 47 },
];

const nomes = pessoas.map((valor) => valor.nome);
const idade = pessoas.map((valor) => ({ idade: valor.idade }));
const id = pessoas.map((valor, indice) => {
  const novoObjeto = {...valor}
  novoObjeto.id = indice + 1;
  return novoObjeto;
});

console.log(id);
console.log(pessoas)

const pessoasComNomeGrande = pessoas.filter((valor) => valor.nome.length >= 5);
const pessoasComIdadeAvancada = pessoas.filter((valor) => valor.idade >= 50);
const nomeTerminaComA = pessoas.filter((valor) =>
  valor.nome.toLowerCase().endsWith("a"),
);
// console.log(nomeTerminaComA)
