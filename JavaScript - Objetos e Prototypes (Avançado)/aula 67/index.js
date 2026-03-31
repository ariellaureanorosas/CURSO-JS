//defineProperty - defineProperties

function Produto(nome, preco, estoque) {
  Object.defineProperties(this, {
    nome: {
      value: nome,
      enumerable: true,
      writable: false,
      configurable: false,
    },
    preco: {
      value: preço,
      enumerable: true,
      writable: true,
      configurable: false,
    },
  });

  Object.defineProperty(this, "estoque", {
    value: estoque, // valor
    enumerable: true, //mostra a chave
    writable: false, // pode alterar o valor
    configurable: false, //pode configurar a chave
  });
}

const p1 = new Produto("Camiseta", 10, 5);
console.log(Object.keys(p1));
