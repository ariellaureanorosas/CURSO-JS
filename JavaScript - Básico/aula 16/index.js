const pessoa = {
  //OBJETO LITERAL
  nome: "Ariel",
  sobrenome: "Rosas",
  idade: 18,
};

function criaPessoa(nome, sobrenome, idade) {
  //CRIAÇÃO DE UMA FUNÇÕES CONSTRUTORA DE OBJETOS
  return {
    nome: nome,
    sobrenome: sobrenome,
    idade: idade,
  };
}

/*
FORMA SIMPLIFICADA:

function criaPessoa(nome, sobrenome, idade) { //CRIAÇÃO DE UMA FUNÇÕES CONSTRUTORA DE OBJETOS
    return {nome,sobrenome,idade} -> o JavaScript entende automaticamente
}
 */
const pessoa01 = criaPessoa("Ariel", "Rosas", 18);
// console.log(pessoa01.nome);
// console.log(pessoa01.sobrenome);
// console.log(pessoa01.idade);

const pessoa1 = {
  nome: "Ariel",
  sobrenome: "Rosas",
  idade: 18,

  fala() {
    console.log(`${this.nome} ${this.sobrenome} está dando um oi... e sua idade é: ${this.idade}`);
  },

  imcremento() {
    this.idade++;
  },
};

pessoa1.fala();
pessoa1.imcremento();
pessoa1.fala();
pessoa1.imcremento()
pessoa1.fala();
pessoa1.imcremento()
