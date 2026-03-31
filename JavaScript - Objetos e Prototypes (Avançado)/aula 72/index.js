//Produto -> aumento, desconto
// Camiseta, caneca, lápis

function Produto(nome, preco) {
  ((this.nome = nome), (this.preco = preco));
}

Produto.prototype.aumento = function (aumento) {
  this.preco += aumento;
};
Produto.prototype.desconto = function (desconto) {
  this.preco -= desconto;
};

function Camiseta(nome, preco, cor) {
  Produto.call(this, nome, preco);
  this.cor = cor;
}
Camiseta.prototype = Object.create(Produto.prototype);
Camiseta.prototype.constructor = Camiseta;

function Caneca(nome, preco, material, estoque) {
  Produto.call(this, nome, preco);
  this.material = material;

  Object.defineProperty(this, "estoque", {
    enumerable: true,
    configurable: false,

    get: function () {
      return estoque;
    },
    set: function (valor) {
      if (typeof valor !== "number") return;
      estoque = valor;
    },
  });
}
Caneca.prototype = Object.create(Produto.prototype);
Caneca.prototype.constructor = Caneca;

const produto = new Produto("teste", 100);
const camiseta = new Camiseta("Regata", 100, "azul");
const caneca = new Caneca("Sport", 50, "porcelana", 5);

console.log(camiseta);
console.log(caneca);
console.log(produto);


