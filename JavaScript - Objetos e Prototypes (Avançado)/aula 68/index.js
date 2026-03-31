function Produto(nome, preco, estoque) {
  this.nome = nome;
  this.preco = preco;
  let estoquePrivado = estoque; // se eu quiser criar uma chave
  Object.defineProperty(this, "estoque", {
    enumerable: true, //mostra a chave
    configurable: false, //pode configurar a chave
    get: function () {
      return estoquePrivado;
    },
    set: function (valor) {
      if (typeof valor !== "number") throw new TypeError("Escreva um valor númerico");
        estoquePrivado = valor
    },
  });
}

const p1 = new Produto("Camiseta", 10, 5);
console.log(p1);
p1.estoque = 500;
console.log(p1.estoque)
