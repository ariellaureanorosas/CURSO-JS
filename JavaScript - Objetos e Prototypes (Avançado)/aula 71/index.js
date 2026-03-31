//New Object -> Object.prototype
const objA = {
  chaveA: "A",
  //__proto__: Object.prototype
};

const objB = {
  chaveA: "B",
  //__proto__: objA
};

const objC = new Object();
objC.chaveC = "C";

Object.setPrototypeOf(objB, objA);
Object.setPrototypeOf(objC, objB);
// console.dir(objB.chaveA);

function Produto(nome, preco) {
  ((this.nome = nome), (this.preco = preco));
}

Produto.prototype.desconto = function (desconto) {
  this.preco = this.preco - this.preco * (desconto / 100);
};

Produto.prototype.aumento = function (aumento) {
  this.preco = this.preco + this.preco * (aumento / 100);
};

//Construtora
const p1 = new Produto("Camiseta", 100);
//Literal
const p2 = {
  produto: "Caneca",
  preco: 100,
};
Object.setPrototypeOf(p2, Produto.prototype);

const p3 = Object.create(Produto.prototype, {
  preco: {
    writable: true,
    configurable: true,
    enumerable: true,
    value: 100,
  },

  tamanho: {
    writable: true,
    configurable: true,
    enumerable: true,
    value: 42,
  },
});
p3.aumento(10)
console.log(p3);

p1.aumento(100);
console.dir(p1);
