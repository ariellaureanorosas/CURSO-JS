// ============================================
// EXERCÍCIO 1: Par ou Ímpar
// ============================================
// Receba um número e retorne "Par" ou "Ímpar"
// Exemplo: parOuImpar(7) → "Ímpar"
// Exemplo: parOuImpar(4) → "Par"

function parOuImpar(numero) {
  if (numero % 2 === 0) return "Par";
  return "Impar";
}
// Versão simplificada:
const parOuImparSimplificado = (numero) => (numero % 2 === 0 ? "Par" : "Impar");

// ============================================
// EXERCÍCIO 2: Maior de Três
// ============================================
// Receba 3 números e retorne o maior deles
// Exemplo: maiorDeTres(3, 7, 5) → 7
// Exemplo: maiorDeTres(10, 2, 8) → 10

function maiorDeTres(a, b, c) {
  return Math.max(a, b, c);
}

// ============================================
// EXERCÍCIO 3: Classificação de Nota
// ============================================
// Receba uma nota (0-100) e retorne:
//   "A" para nota >= 90
//   "B" para nota >= 80
//   "C" para nota >= 70
//   "D" para nota >= 60
//   "F" para nota < 60
// Exemplo: classificarNota(95) → "A"
// Exemplo: classificarNota(72) → "C"
// Exemplo: classificarNota(45) → "F"

function classificarNota(nota) {
  if (nota < 0 || nota > 100 || typeof nota !== "number") {
    return "Nota Inválida";
  }

  if (nota >= 90) return "A";
  if (nota >= 80) return "B";
  if (nota >= 70) return "C";
  if (nota >= 60) return "D";
  return "F";
}
// Versão simplificada:
const classificarNotaSimplificado = (nota) => {
  if (nota >= 90) return "A";
  if (nota >= 80) return "B";
  if (nota >= 70) return "C";
  if (nota >= 60) return "D";
  return "F";
};

// ============================================
// EXERCÍCIO 4: Calculadora Simples
// ============================================
// Receba 2 números e uma operação (+, -, *, /)
// Retorne o resultado da operação
// Exemplo: calculadora(10, 5, "+") → 15
// Exemplo: calculadora(10, 5, "-") → 5
// Exemplo: calculadora(10, 5, "*") → 50
// Exemplo: calculadora(10, 5, "/") → 2

function calculadora(num1, num2, operacao) {
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Os dois argumentos precisam ser numeros";
  }

  if (num2 === 0 && operacao === "/") {
    return "não é possivel fazer essa operação";
  }

  switch (operacao) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num1 / num2;
    default:
      return "Erro: Operação inválida. Use +, -, *, ou /.";
  }
}
// Versão simplificada:
const calculadoraSimplificado = (num1, num2, op) => {
  const ops = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => a / b,
  };
  return ops[op] ? ops[op](num1, num2) : "Operação inválida";
};

// Testes:
console.log("=== Suas versões ===");
console.log("Par ou Ímpar:", parOuImpar(7));
console.log("Maior de Três:", maiorDeTres(3, 7, 5));
console.log("Classificação:", classificarNota(85));
console.log("Calculadora:", calculadora(10, 5, "+"));

console.log("\n=== Versões simplificadas ===");
console.log("Par ou Ímpar:", parOuImparSimplificado(7));
console.log("Classificação:", classificarNotaSimplificado(85));
console.log("Calculadora:", calculadoraSimplificado(10, 5, "+"));
