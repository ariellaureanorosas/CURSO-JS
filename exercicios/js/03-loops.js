// ============================================
// EXERCÍCIO 1: Contagem Regressiva
// ============================================
// Imprima uma contagem regressiva de 10 até 1
// Depois imprima "Feliz Ano Novo!"
// Resultado esperado:
//   10
//   9
//   8
//   ...
//   1
//   Feliz Ano Novo!

// seu código aqui:

// for (let index = 10; index > 0; index--) {
//   console.log(index);
//   if (index === 1) console.log("Feliz ano novo");
// }

// ============================================
// EXERCÍCIO 2: Soma de 1 até 100
// ============================================
// Some todos os números de 1 até 100
// Resultado esperado: 5050

// seu código aqui:
let soma = 0;
for (let index = 0; index <= 100; index++) {
  soma += index;
}
// console.log(soma);

// Versão simplificada (for):
let soma2 = 0;
for (let i = 1; i <= 100; i++) {
  soma2 += i;
}

// Versão mais profissional (fórmula matemática):
const soma3 = (100 * 101) / 2;

// ============================================
// EXERCÍCIO 3: Tabuada do 7
// ============================================
// Imprima a tabuada do 7 (7x1 até 7x10)
// Resultado esperado:
//   7 x 1 = 7
//   7 x 2 = 14
//   ...
//   7 x 10 = 70

// seu código aqui:

function tabuada(numero) {
  for (let index = 0; index <= 10; index++) {
    const resultado = numero * index;
    console.log(`${numero} x ${index} = ${resultado}`);
  }
}

//tabuada(7)


// ============================================
// EXERCÍCIO 4: Números Pares de 1 a 50
// ============================================
// Imprima todos os números pares de 1 a 50
// Resultado esperado: 2, 4, 6, 8, ... 50

// seu código aqui:

// for (let index = 1; index <= 50; index++) {
//   if (index % 2 === 0) console.log(index);
// }

// ============================================
// EXERCÍCIO 5: Fatorial
// ============================================
// Calcule o fatorial de um número usando while
// Exemplo: fatorial(5) → 120 (porque 5x4x3x2x1 = 120)
// Exemplo: fatorial(0) → 1

function fatorial(numero) {
  let resultado = 1
  for (let index = 2; index <= numero; index++) {
    resultado *= index
  }
  return resultado
}

// Versão com while (como pede o enunciado):
function fatorialWhile(numero) {
  let resultado = 1;
  let i = 2;
  while (i <= numero) {
    resultado *= i;
    i++;
  }
  return resultado;
}


// ============================================
// EXERCÍCIO 6: Pirâmide de Asteriscos
// ============================================
// Imprima a seguinte pirâmide:
//   *
//   **
//   ***
//   ****
//   *****

// seu código aqui:

let linha = ''

for (let index = 0; index <= 5; index++) {
  linha += '*'
  console.log(linha)
}

// Versão com repeat():
for (let i = 1; i <= 5; i++) {
  console.log('*'.repeat(i));
}


// Testes:
console.log("=== Suas versões ===");
console.log("Soma 1-100:", soma);
console.log("Fatorial:", fatorial(5));

console.log("\n=== Versões simplificadas ===");
console.log("Soma (fórmula):", soma3);
console.log("Fatorial (while):", fatorialWhile(5));
