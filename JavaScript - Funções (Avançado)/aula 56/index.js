//Função construtora -> retorna Objetos
//Função Fábrica -> objetos
//Contrutora -> inicia com letra maiuscula

function Pessoa(nome, sobrenome) {
  //atributos ou métodos privados
  const id = 123456;
  const metodoInterno = function () {
    console.log("Privado");
  };

  //Atributos ou métodos públicos
  this.nome = nome;
  this.sobrenome = sobrenome;
  this.metodo = function () {
    console.log(this.nome + "Sou um método");
  };
}

const p1 = new Pessoa("Ariel", "Rosas");
const p2 = new Pessoa("Otávio", "Miranda");
