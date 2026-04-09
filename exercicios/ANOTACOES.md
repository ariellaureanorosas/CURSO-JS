# 📘 Exercícios JavaScript

## 📚 Tópicos Exercitados
- Variáveis e Tipos
- Condicionais
- Loops
- Arrays
- Objetos
- Funções

---

## 📌 Variáveis e Tipos

### Exercício 1: Cadastro de Produto
Crie variáveis para representar um produto: nome, preço, quantidade em estoque e se está em promoção.

```javascript
// Solução
const nomeProduto = 'Camiseta Oversized';
let preco = 89.90;
let quantidadeEstoque = 45;
let emPromocao = true;

// Alterando o preço por causa da promoção
preco = 59.90;
```

### Exercício 2: Conversão de Tipos
Converta os seguintes valores:
- String "42" para número
- Número 123 para string
- String "true" para booleano

```javascript
// Solução
let numero = Number('42');           // 42
let string = String(123);          // "123"
let booleano = Boolean('true');    // true
```

### Exercício 3: Calculadora de IMC
Calcule o IMC com peso e altura, mostrando o resultado formatado.

```javascript
// Solução
const peso = 70;
const altura = 1.75;
const imc = peso / (altura ** 2);
console.log(`IMC: ${imc.toFixed(2)}`); // 22.86
```

### Exercício 4: Área do Círculo
Calcule a área de um círculo (raio = 7) e arredonde para cima.

```javascript
// Solução
const raio = 7;
const area = Math.PI * Math.pow(raio, 2);
const areaArredondada = Math.ceil(area); // 154
```

---

## 📌 Condicionais

### Exercício 1: Par ou Ímpar
Retorne "Par" ou "Ímpar" baseado no número.

```javascript
// Solução
const parOuImpar = n => n % 2 === 0 ? 'Par' : 'Ímpar';
console.log(parOuImpar(7));  // 'Ímpar'
console.log(parOuImpar(10)); // 'Par'
```

### Exercício 2: Maior de Três
Receba 3 números e retorne o maior.

```javascript
// Solução
const maiorDeTres = (a, b, c) => Math.max(a, b, c);
console.log(maiorDeTres(3, 7, 5)); // 7
```

### Exercício 3: Classificação de Nota
Classifique a nota:
- A (>= 90), B (>= 80), C (>= 70), D (>= 60), F (< 60)

```javascript
// Solução
function classificarNota(nota) {
    if (nota < 0 || nota > 100) return 'Nota Inválida';
    if (nota >= 90) return 'A';
    if (nota >= 80) return 'B';
    if (nota >= 70) return 'C';
    if (nota >= 60) return 'D';
    return 'F';
}
```

### Exercício 4: Calculadora Simples
Receba 2 números e uma operação (+, -, *, /).

```javascript
// Solução
const calculadora = (num1, num2, operacao) => {
    switch (operacao) {
        case '+': return num1 + num2;
        case '-': return num1 - num2;
        case '*': return num1 * num2;
        case '/': return num2 !== 0 ? num1 / num2 : 'Erro';
        default: return 'Opção inválida';
    }
};
```

### Exercício 5: Classificador de IMC
Classifique o IMC (magro, normal, sobrepeso, obeso).

```javascript
// Solução
function classificarIMC(imc) {
    if (imc < 18.5) return 'Magro';
    if (imc < 25) return 'Normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obeso';
}
```

---

## 📌 Loops

### Exercício 1: Contagem Regressiva
Imprima de 10 até 1, depois "Feliz Ano Novo!".

```javascript
// Solução
for (let i = 10; i > 0; i--) {
    console.log(i);
}
console.log('Feliz Ano Novo!');
```

### Exercício 2: Soma de 1 até 100
Some todos os números de 1 até 100.

```javascript
// Solução
let soma = 0;
for (let i = 1; i <= 100; i++) {
    soma += i;
}
console.log(soma); // 5050
```

### Exercício 3: Tabuada do 7
Imprima a tabuada do 7 (7x1 até 7x10).

```javascript
// Solução
function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}
tabuada(7);
```

### Exercício 4: Números Pares de 1 a 50
Imprima todos os números pares.

```javascript
// Solução
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) console.log(i);
}
```

### Exercício 5: Fatorial
Calcule o fatorial de um número.

```javascript
// Solução
function fatorial(numero) {
    let resultado = 1;
    for (let i = 2; i <= numero; i++) {
        resultado *= i;
    }
    return resultado;
}
console.log(fatorial(5)); // 120
```

### Exercício 6: Pirâmide de Asteriscos
Imprima uma pirâmide.

```javascript
// Solução
let linha = '';
for (let i = 1; i <= 5; i++) {
    linha += '*';
    console.log(linha);
}
```

### Exercício 7: Fibonacci
Imprima os 10 primeiros números de Fibonacci.

```javascript
// Solução
let a = 0, b = 1;
for (let i = 0; i < 10; i++) {
    console.log(a);
    [a, b] = [b, a + b];
}
```

---

## 📌 Arrays

### Exercício 1: Criar e Acessar
Crie array com 5 frutas, imprima primeira e última.

```javascript
// Solução
const frutas = ['Maçã', 'Banana', 'Laranja', 'Uva', 'Manga'];
console.log(`Primeira: ${frutas[0]}, Última: ${frutas[frutas.length - 1]}`);
```

### Exercício 2: Adicionar e Remover
Adicione 0 no início, 6 no final, remova o primeiro.

```javascript
// Solução
let numeros = [1, 2, 3, 4, 5];
numeros.unshift(0);
numeros.push(6);
numeros.shift();
console.log(numeros); // [2, 3, 4, 5, 6]
```

### Exercício 3: Somar Array
Some todos os números de um array.

```javascript
// Solução
const numeros = [1, 2, 3, 4, 5];
const soma = numeros.reduce((acc, val) => acc + val, 0);
console.log(soma); // 15
```

### Exercício 4: Encontrar Máximo
Encontre o maior número em um array.

```javascript
// Solução
const nums = [42, 7, 91, 3, 58];
const max = Math.max(...nums);
console.log(max); // 91
```

### Exercício 5: Filtrar Pares
Filtre apenas os números pares.

```javascript
// Solução
const pares = [1, 2, 3, 4, 5, 6];
const numerosPares = pares.filter(n => n % 2 === 0);
console.log(numerosPares); // [2, 4, 6]
```

### Exercício 6: Dobrar Valores
Crie novo array com o dobro dos valores.

```javascript
// Solução
const valores = [1, 2, 3];
const dobrado = valores.map(n => n * 2);
console.log(dobrado); // [2, 4, 6]
```

### Exercício 7: Inverter Array
Inverta um array.

```javascript
// Solução
const n = [1, 2, 3, 4, 5, 6];
const invertido = n.reverse();
console.log(invertido); // [6, 5, 4, 3, 2, 1]
```

### Exercício 8: Remover Duplicatas
Remova valores duplicados.

```javascript
// Solução
const duplicatas = [1, 2, 2, 3, 3, 3, 4];
const unicas = [...new Set(duplicatas)];
console.log(unicas); // [1, 2, 3, 4]
```

### Exercício 9: Pipeline filter + map + reduce
Filtre pares, some 10, multiplique por 2.

```javascript
// Solução
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const resultado = nums
    .filter(n => n % 2 === 0)
    .map(n => n + 10)
    .map(n => n * 2);
console.log(resultado); // [24, 28, 32, 36, 40]
```

---

## 📌 Objetos

### Exercício 1: Criar Objeto
Crie um objeto "pessoa" com nome, idade e cidade.

```javascript
// Solução
const pessoa = {
    nome: 'Ariel',
    idade: 18,
    cidade: 'Camaragibe'
};
```

### Exercício 2: Iterar Propriedades
Liste todas as propriedades de um objeto.

```javascript
// Solução
const carro = {
    marca: 'Toyota',
    modelo: 'Corolla',
    ano: 2022
};

for (let chave in carro) {
    console.log(`${chave}: ${carro[chave]}`);
}
```

### Exercício 3: Calculadora como Objeto
Crie objeto com métodos somar, subtrair, multiplicar, dividir.

```javascript
// Solução
const calculadora = {
    calcular(valor1, valor2, operacao) {
        switch (operacao) {
            case '+': return valor1 + valor2;
            case '-': return valor1 - valor2;
            case '*': return valor1 * valor2;
            case '/': return valor1 / valor2;
        }
    }
};
console.log(calculadora.calcular(10, 5, '+')); // 15
```

### Exercício 4: Array de Objetos com Média
Calcule a média das notas de 3 alunos.

```javascript
// Solução
const alunos = [
    { nome: 'Ariel', nota: 10 },
    { nome: 'Laureano', nota: 8 },
    { nome: 'Rosas', nota: 6 }
];

const media = alunos.reduce((acc, a) => acc + a.nota, 0) / alunos.length;
console.log(media); // 8
```

### Exercício 5: Contar Propriedades
Conte quantas propriedades um objeto tem.

```javascript
// Solução
const objetos = { a: 1, b: 2, c: 3, d: 4 };
console.log(Object.keys(objetos).length); // 4
```

---

## 📌 Funções

### Exercício 1: Palíndromo
Verifique se uma string é um palíndromo.

```javascript
// Solução
const ehPalindromo = texto => {
    const limpo = texto.toLowerCase().replace(/\s/g, '');
    return limpo === limpo.split('').reverse().join('');
};
console.log(ehPalindromo('radar')); // true
console.log(ehPalindromo('ola'));  // false
```

### Exercício 2: Default Parameters
Função de saudação com valor padrão.

```javascript
// Solução
const saudar = (nome = 'Visitante') => `Olá, ${nome}!`;
console.log(saudar());          // 'Olá, Visitante!'
console.log(saudar('Ana'));    // 'Olá, Ana!'
```

### Exercício 3: Callback
Função que processa array com callback.

```javascript
// Solução
const processarArray = (arr, callback) => arr.map(callback);

console.log(processarArray([1, 2, 3], x => x * 2)); // [2, 4, 6]
console.log(processarArray([1, 2, 3], x => x + 10)); // [11, 12, 13]
```

### Exercício 4: Fibonacci Recursivo
Calcule o n-ésimo número de Fibonacci.

```javascript
// Solução
const fibonacci = n => {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
};
console.log(fibonacci(10)); // 55
```

### Exercício 5: IIFE
IIFE que imprima "Olá, Mundo!".

```javascript
// Solução
(() => console.log('Olá, Mundo!'))();
```

### Exercício 6: Contar Vogais
Conte quantas vogais tem em uma string.

```javascript
// Solução
const contarVogais = str => {
    const vogais = str.toLowerCase().match(/[aeiouáéíóú]/gi);
    return vogais ? vogais.length : 0;
};
console.log(contarVogais('JavaScript')); // 3
```

### Exercício 7: Deep Clone
Clone um objeto aninhado sem referência.

```javascript
// Solução
const deepClone = obj => JSON.parse(JSON.stringify(obj));

const original = { a: 1, b: { c: 2 } };
const clone = deepClone(original);
clone.b.c = 99;
console.log(original.b.c); // 2 (não mudou!)
```

---

## 📌 Projetos Práticos

### Projeto 1: Lista de Tarefas
```javascript
// Solução
const tarefas = [];
const input = document.querySelector('#input');
const lista = document.querySelector('#lista');

function adicionarTarefa(texto) {
    tarefas.push({ texto, concluida: false });
    renderizar();
}

function toggleTarefa(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    renderizar();
}

function renderizar() {
    lista.innerHTML = tarefas.map((t, i) => `
        <li class="${t.concluida ? 'concluida' : ''}">
            ${t.texto}
            <button onclick="toggleTarefa(${i})">✓</button>
        </li>
    `).join('');
}
```

### Projeto 2: Calculadora
```javascript
// Solução
function calculadora() {
    let display = '';
    
    return {
        adicionar: (n) => display += n,
        limpar: () => display = '',
        calcular: () => {
            try {
                display = String(eval(display));
            } catch {
                display = 'Erro';
            }
        },
        getDisplay: () => display
    };
}

const calc = calculadora();
calc.adicionar('10 + 5');
calc.calcular();
console.log(calc.getDisplay()); // '15'
```

### Projeto 3: Relógio
```javascript
// Solução
function relogio() {
    const timer = document.querySelector('.timer');
    let segundos = 0;
    let intervalo;

    function formatar(s) {
        return new Date(s * 1000).toISOString().substring(11, 19);
    }

    return {
        iniciar: () => {
            intervalo = setInterval(() => {
                segundos++;
                timer.textContent = formatar(segundos);
            }, 1000);
        },
        pausar: () => clearInterval(intervalo),
        zerar: () => {
            clearInterval(intervalo);
            segundos = 0;
            timer.textContent = '00:00:00';
        }
    };
}
```

### Projeto 4: Carrinho com localStorage
```javascript
// Solução
function adicionarAoCarrinho(produto) {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho.push(produto);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function verCarrinho() {
    return JSON.parse(localStorage.getItem('carrinho')) || [];
}

function limparCarrinho() {
    localStorage.removeItem('carrinho');
}
```
