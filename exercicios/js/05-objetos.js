// ============================================
// EXERCÍCIO 1: Criar Objeto
// ============================================
// Crie um objeto "pessoa" com as propriedades:
//   - nome: seu nome
//   - idade: sua idade
//   - cidade: sua cidade
// Exemplo: { nome: "João", idade: 25, cidade: "São Paulo" }

// seu código aqui:
const Pessoa = {
  nome: "Ariel",
  idade: 18,
  cidade: "Camaragibe",
};

// ============================================
// EXERCÍCIO 2: Acessar Propriedades
// ============================================
// Dado o objeto carro, imprima cada propriedade
// Exemplo de saída:
//   Marca: Toyota
//   Modelo: Corolla
//   Ano: 2022
//   Cor: prata

const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2022,
  cor: "prata",
};

// seu código aqui:

// for (const chaves in carro) {
//   console.log(`${chaves}: ${carro[chaves]}`)
// }

// ============================================
// EXERCÍCIO 3: Objeto Calculadora
// ============================================
// Crie um objeto com métodos para:
//   - somar(a, b) → a + b
//   - subtrair(a, b) → a - b
//   - multiplicar(a, b) → a * b
//   - dividir(a, b) → a / b
// Exemplo: calculadora.somar(10, 5) → 15

const calculadora = {
  Calcular(valor1, valor2, operacao) {
    if (typeof valor1 !== "number" || typeof valor2 !== "number")
      return "Defina valores corretos";
    switch (operacao) {
      case "+":
        return valor1 + valor2;
      case "-":
        return valor1 - valor2;
      case "*":
        return valor1 * valor2;
      case "/":
        return valor1 / valor2;
      default:
        return "Defina uma operação Especifica";
    }
  },
};

console.log(calculadora.Calcular(20, 10, '-'));

// ============================================
// EXERCÍCIO 4: Array de Objetos
// ============================================
// Crie um array com 3 alunos, cada um com:
//   - nome: nome do aluno
//   - nota: nota do aluno (0-10)
// Depois calcule a média das notas
// Exemplo: [{nome: "Ana", nota: 8}, {nome: "Bob", nota: 7}, {nome: "Carlos", nota: 9}]
// Média esperada: 8

// seu código aqui:

const alunos = [
  {nome: 'Ariel', nota: 10},
  {nome: 'Laureano', nota: 8},
  {nome: 'Rosas', nota: 6}
]

media(alunos)

function media (alunos){
  let soma = 0
  for (let index = 0; index < alunos.length; index++) {
    soma += alunos[index].nota
  }

  const mediaCalculada = soma / alunos.length
  console.log(mediaCalculada)
}

// ============================================
// EXERCÍCIO 5: Contar Propriedades
// ============================================
// Conte quantas propriedades um objeto tem
// Exemplo: contarPropriedades({a: 1, b: 2, c: 3}) → 3

function contarPropriedades(obj) {
  // seu código aqui
}

// Testes:
// console.log("Calculadora 10 + 5:", calculadora.somar(10, 5));
// console.log("Média dos alunos:", /* sua variável */);
// console.log("Propriedades do carro:", contarPropriedades(carro));
