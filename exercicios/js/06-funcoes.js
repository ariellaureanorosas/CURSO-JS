// ============================================
// EXERCÍCIO 1: Palíndromo (função tradicional)
// ============================================
// Verifique se uma string é um palíndromo
// (lê igual de trás pra frente)
// Exemplo: ehPalindromo("radar") → true
// Exemplo: ehPalindromo("ola") → false
// Dica: ignore maiúsculas/minúsculas e acentos

function ehPalindromo(texto) {
  // seu código aqui
}


// ============================================
// EXERCÍCIO 2: Palíndromo (arrow function)
// ============================================
// Refaça o exercício acima como arrow function
// Exemplo: ehPalindromoArrow("radar") → true

const ehPalindromoArrow = /* seu código aqui */;


// ============================================
// EXERCÍCIO 3: Default Parameters
// ============================================
// Crie uma função de saudação com valor padrão
// Se não passar nome, use "Visitante"
// Exemplo: saudar() → "Olá, Visitante!"
// Exemplo: saudar("Ana") → "Olá, Ana!"

function saudar(nome) {
  // seu código aqui
}


// ============================================
// EXERCÍCIO 4: Callback
// ============================================
// Crie uma função que receba um array e um callback
// Aplique o callback a cada elemento e retorne novo array
// Exemplo: processarArray([1, 2, 3], x => x * 2) → [2, 4, 6]
// Exemplo: processarArray([1, 2, 3], x => x + 10) → [11, 12, 13]

function processarArray(arr, callback) {
  // seu código aqui
}


// ============================================
// EXERCÍCIO 5: Fibonacci Recursivo
// ============================================
// Calcule o n-ésimo número da sequência de Fibonacci
// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34...
// Exemplo: fibonacci(0) → 0
// Exemplo: fibonacci(6) → 8
// Exemplo: fibonacci(10) → 55

function fibonacci(n) {
  // seu código aqui
}


// ============================================
// EXERCÍCIO 6: IIFE
// ============================================
// Crie uma IIFE (Immediately Invoked Function Expression)
// que imprima "Olá, Mundo!"
// Exemplo de IIFE: (function() { /* código */ })()

// seu código aqui:


// Testes:
console.log("Palíndromo 'radar':", ehPalindromo("radar"));
console.log("Saudação padrão:", saudar());
console.log("Saudação personalizada:", saudar("Ana"));
console.log("Processar [1,2,3] com x2:", processarArray([1, 2, 3], x => x * 2));
console.log("Fibonacci 10:", fibonacci(10));
