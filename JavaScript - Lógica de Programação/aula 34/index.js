//For in lê os indices ou chaves do objeto
const pessoa = {
  nome: "Ariel",
  sobrenome: "Rosas",
  idade: 18,
};

// console.log(pessoa.nome);
// console.log(pessoa['nome']);
// const chave = 'nome'
// console.log(pessoa[chave]);

for (let chave in pessoa) {
  console.log(chave, pessoa[chave]);
}

const frutas = ["uva", "maçã", "pera"];

for (let index in frutas) {
  //console.log(frutas[index])
}
