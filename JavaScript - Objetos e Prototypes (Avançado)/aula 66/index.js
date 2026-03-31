const pessoa = {
  nome: "Ariel",
  sobrenome: "Rosas",
};

console.log(pessoa.nome); // console.log(pessoa['nome'])
console.log(pessoa.sobrenome); // console.log(pessoa['sobrenome'])

const pessoa1 = new Object();
pessoa1.nome = "Ariel";
pessoa1.sobrenome = "Rosas";
pessoa1.idade = 18;
pessoa1.falarNome = function () {
  return `nome: ${this.nome} está falando seu nome`;
};
pessoa1.getDataNascimento = function (params) {
  const dataAtual = new Date();
  return dataAtual.getFullYear() - this.idade;
};

// delete pessoa1.nome -> deleta a chave do objeto
// console.log(pessoa1.getDataNascimento())

for (let chave in pessoa1) {
  console.log(pessoa1[chave]);
}

// Factory Functions / Contructor Functions / Classes

function criaPessoa(nome, sobrenome) {
  return {
    nome,
    sobrenome,
    get nomeCompleto() {
      return `${this.nome} ${this.sobrenome}`;
    },
  };
}

const p1 = criaPessoa("Ariel", "Rosas");
console.log(p1.nomeCompleto);
//----------------------------------------

function Pessoa(nome, sobrenome) {
  this.nome = nome;
  this.sobrenome = sobrenome;
  Object.freeze(this) // -> não pode alterar mais nada no objeto
}

// {} <- this -> this
const p2 = new Pessoa('Ariel', 'Rosas')
Object.freeze(p2) //Congela o objeto não sendo possivel alterar os valores dentro dele
console.log(p2)
