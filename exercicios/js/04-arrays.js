// ============================================
// EXERCÍCIO 1: Criar e Acessar Array
// ============================================
// Crie um array com 5 frutas
// Imprima a primeira e a última fruta
// Exemplo: ["Maçã", "Banana", "Laranja", "Uva", "Manga"]
// Resultado: "Primeira: Maçã" e "Última: Manga"

// seu código aqui:
const frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga"]
//console.log(`Primeiro: ${frutas[0]}, Ultimo: ${frutas[frutas.length-1]}`)

// ============================================
// EXERCÍCIO 2: Adicionar e Remover
// ============================================
// Dado o array [1, 2, 3, 4, 5]:
//   - Adicione o número 0 no INÍCIO
//   - Adicione o número 6 no FINAL
//   - Remova o PRIMEIRO elemento
// Resultado esperado: [2, 3, 4, 5, 6]

let numeros = [1, 2, 3, 4, 5];

// seu código aqui:
numeros.unshift(0)
numeros.push(6)
numeros.shift()
//console.log(numeros)

// ============================================
// EXERCÍCIO 3: Somar Array
// ============================================
// Some todos os números de um array
// Exemplo: somarArray([1, 2, 3, 4, 5]) → 15

let numeros2 = [1, 2, 3, 4, 5]
const soma = numeros2.reduce((acumulador, valor) => acumulador + valor, 0)
//console.log(soma)


// ============================================
// EXERCÍCIO 4: Encontrar Máximo
// ============================================
// Encontre o maior número em um array
// Exemplo: encontrarMaximo([3, 7, 2, 9, 1]) → 9

const numerosAleatorios = [42, 7, 91, 3, 58, 21, 67]
const max = Math.max(...numerosAleatorios)
//console.log(max)


// ============================================
// EXERCÍCIO 5: Filtrar Pares
// ============================================
// Filtre apenas os números pares de um array
// Exemplo: filtrarPares([1, 2, 3, 4, 5, 6]) → [2, 4, 6]

const pares = [1, 2, 3, 4, 5, 6]
const numerosPares = pares.filter(value => value % 2 === 0)
//console.log(numerosPares)


// ============================================
// EXERCÍCIO 6: Dobrar Valores
// ============================================
// Crie um novo array com o dobro dos valores
// Exemplo: dobrarValores([1, 2, 3]) → [2, 4, 6]

const valores = [1, 2, 3]
const dobrado = valores.map(value => value * 2)
//console.log(dobrado);


// ============================================
// EXERCÍCIO 7: Inverter Array
// ============================================
// Inverta um array SEM usar reverse()
// Exemplo: inverterArray([1, 2, 3]) → [3, 2, 1]

const n = [1, 2, 3, 4, 5, 6]
const invertido = n.reverse()
//console.log(invertido)

// ============================================
// EXERCÍCIO 8: Remover Duplicatas
// ============================================
// Remova valores duplicados de um array
// Exemplo: removerDuplicatas([1, 2, 2, 3, 3, 3, 4]) → [1, 2, 3, 4]

const duplicatas = [1, 2, 2, 3, 3, 3, 4]
const unicas = [...new Set(duplicatas)]
console.log(unicas)