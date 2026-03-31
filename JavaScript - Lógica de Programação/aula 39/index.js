//Escreva uma função que recebe dois números e retorne o maior deles

// function maiorMenor(numero1, numero2) {
//     const resultado = numero1 > numero2 ? 'numero 1 é maior' : 'numero 2 é menor'
//     return resultado 
// }

const max = (numero1, numero2) => numero1 > numero2 ? numero1 : numero2

console.log(max(50, 200))