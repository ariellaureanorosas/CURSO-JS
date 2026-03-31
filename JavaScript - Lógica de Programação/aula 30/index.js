// let a = "A";
// let b = "B";
// let c = "C";

// const letras = [b, c, a];

// [a, b, c] = numeros;

// console.log(a, b, c);
//... rest, ...spread
//               0  1  2  3  4  5  6  7  8
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const [primeiroNumero, segundoNumero, ...resto] = numeros;
const [um, , tres, , cinco] = numeros; // pula indices
//console.log(primeiroNumero, segundoNumero, resto);

const numeros2 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
const [lista1, lista2, lista3] = numeros2;
console.log(lista1[1]);
//console.log(numeros2[0][1]);
