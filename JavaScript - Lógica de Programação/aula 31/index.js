const pessoa = {
// nome: "Ariel",
  sobrenome: "Rosas",
  idade: 18,
  endereco: {
    rua: "Itaipu",
    numero: 115,
  },
};
//Atribuição via desetruturação

const { nome: n = 'Qualquer coisa', sobrenome, idade } = pessoa; // eu consigo alterar o nome da chave
// console.log(n, sobrenome);
const {endereco: {rua, numero}} = pessoa
console.log(rua, numero);
