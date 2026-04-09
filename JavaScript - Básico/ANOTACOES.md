# 📘 JavaScript - Básico

## 📚 Tópicos deste módulo
- Variáveis e Constantes (let, const)
- Tipos de Dados (String, Number, Boolean, null, undefined)
- Operadores Aritméticos e Math
- Métodos de String
- Arrays (push, pop, shift, unshift, slice)
- Funções (tradicional, anônima, arrow)
- Objetos Literais e Factory Functions
- this em Objetos
- Primitivos vs Referência
- Manipulação do DOM e Eventos

---

## 📌 Variáveis e Constantes

### 🧠 Conceito
Imagina uma variável como uma caixa etiquetada onde você guarda um valor. A `let` é uma caixa que você pode trocar o conteúdo, a `const` é uma caixa selada que não pode trocar o conteúdo. Cada "tipo" de dado é como um formato diferente de caixa.

### 💻 Código explicado

```javascript
// Variável com let - pode mudar o valor
let nome = 'Ariel';
nome = 'Rosas'; // OK, posso mudar

// Constante com const - NÃO pode mudar o valor
const nome2 = 'Ariel';
// nome2 = 'Rosas'; // ERRO!

// Regras para nomear variáveis
// ✅ camelCase: nomeCompleto, idadeUsuario
// ❌ com espaço: nome completo
// ❌ com traço: nome-completo
// ❌ começa com número: 2nome
```

### 🌍 Exemplo prático real

```javascript
// Sistema de cadastro de cliente
const nomeCliente = 'Maria Silva';
let idadeCliente = 28;
let saldoConta = 1500.75;

// Maria fez aniversário
idadeCliente = 29; // OK com let
```

### ⚠️ Erros comuns
- Usar `var` em vez de `let` ou `const`
- Tentar reatribuir uma `const`
- Não usar `camelCase`

### 🏋️ Exercício + 💡 Solução
Crie variáveis para um produto: nome, preço, quantidade.

```javascript
// Solução
const nomeProduto = 'Camiseta Oversized';
let preco = 89.90;
let quantidade = 45;
```

🚀 **Desafio extra:** Troque o valor de `preco` para 59.90 e verifique o resultado.

---

## 📌 Tipos de Dados

### 🧠 Conceito
Cada tipo de dado é como um formato de caixa diferente. Texto vai numa caixa de letras, números numa caixa de números, verdadeiro/falso numa caixa de sim/não.

### 💻 Código explicado

```javascript
const texto = "Ariel";     // String (texto)
const numero = 19;         // Number (inteiro)
const decimal = 10.52;     // Number (float)
let indef;                 // undefined - variável sem valor
const nulo = null;         // null - intencionalmente vazio
const ativo = true;        // Boolean - true ou false

// Verificar tipo
console.log(typeof texto);  // 'string'
console.log(typeof numero); // 'number'
```

### 🌍 Exemplo prático real

```javascript
const usuario = {
    nome: 'Maria',        // string
    idade: 28,           // number
    ativo: true,         // boolean
    preferencias: null   // null (não definido ainda)
};
```

### ⚠️ Erros comuns
- Confundir `null` com `undefined`
- Não usar `camelCase`
- Esquecer de fechar aspas

### 🏋️ Exercício + 💡 Solução
Crie variáveis dos 5 tipos primitivos e mostre o typeof de cada.

```javascript
// Solução
const nome = 'Ana';           // string
const idade = 25;            // number
const ativo = true;          // boolean
let indefinido;              // undefined
const vazio = null;          // object

console.log(typeof nome, typeof idade, typeof ativo, typeof indefinido, typeof vazio);
```

🚀 **Desafio extra:** Verifique o tipo de uma array e um objeto.

---

## 📌 Operadores Aritméticos e Math

### 🧠 Conceito
Matemática no JS é como numa calculadora. A ordem de precedência importa: primeiro potências, depois multiplicação/divisão, depois soma/subtração. Math é uma "caixa de ferramentas" com funções prontas.

### 💻 Código explicado

```javascript
// Operadores básicos
const soma = 10 + 5;       // 15
const sub = 10 - 3;        // 7
const mult = 4 * 3;        // 12
const div = 15 / 3;        // 5
const pot = 2 ** 3;        // 8 (2 elevado a 3)
const resto = 10 % 3;      // 1 (resto da divisão)

// Precedência: () → ** → * / % → + -
const resultado = 2 + 3 * 4; // 14, não 20

// Conversão de string para número
const num = Number('42');
const numInt = parseInt('42');
const numFloat = parseFloat('3.14');

// Math
Math.sqrt(25);             // 5 (raiz quadrada)
Math.floor(9.8);           // 9 (arredonda baixo)
Math.ceil(9.2);            // 10 (arredonda cima)
Math.round(9.5);           // 10 (arredonda meta)
Math.max(3, 7, 2, 9);     // 9
Math.min(3, 7, 2, 9);     // 2
Math.random();              // número entre 0 e 1
```

### 🌍 Exemplo prático real

```javascript
// Calculadora de IMC
const peso = 70;
const altura = 1.75;
const imc = peso / (altura ** 2);
console.log(`IMC: ${imc.toFixed(2)}`); // 22.86

// Desconto de 20%
const precoOriginal = 100;
const desconto = precoOriginal * 0.20;
const precoFinal = precoOriginal - desconto; // R$ 80
```

### ⚠️ Erros comuns
- `'10' + 5` retorna `'105'` (concatenação!)
- `parseInt('3.14')` resulta em `3` (perde decimais)
- Confundir `%` (resto) com `/` (divisão)

### 🏋️ Exercício + 💡 Solução
Calcule a área de um círculo (raio = 7) e arredonde para cima.

```javascript
// Solução
const raio = 7;
const area = Math.PI * Math.pow(raio, 2);
const areaArredondada = Math.ceil(area);
console.log(areaArredondada); // 154
```

🚀 **Desafio extra:** Gere um número aleatório entre 1 e 60.

---

## 📌 Métodos de String

### 🧠 Conceito
Uma string é uma cadeia de caracteres. Você pode "ler" letras específicas, "cortar" pedaços, "trocar" partes ou "transformar" em maiúsculas/minúsculas.

### 💻 Código explicado

```javascript
const texto = "O rato roeu a roupa";

// Template literal
const frase = `O aluno ${nome} tem ${idade} anos`;

// Acessar caracteres
texto[2];             // 'r'
texto.charAt(2);      // 'r'

// Encontrar posição
texto.indexOf('rato');      // 2
texto.lastIndexOf('o');     // última ocorrência

// Cortar string
texto.slice(2, 6);    // 'rato'
texto.slice(-4);       // 'roma' (do final)

// Substituir
texto.replace('rato', 'gato'); // 'O gato roeu...'

// Separar em array
texto.split(' ');     // ['O', 'rato', 'roeu', ...]

// Maiúsculas e minúsculas
texto.toUpperCase();   // TODO MAIÚSCULO
texto.toLowerCase();   // todo minúsculo

// Tamanho
texto.length;          // 28
```

### 🌍 Exemplo prático real

```javascript
const email = 'usuario@email.com.br';
const dominio = email.split('@')[1]; // 'email.com.br'
const emailValido = email.includes('@') && email.includes('.');
```

### ⚠️ Erros comuns
- Strings são **imutáveis** — métodos retornam nova string
- `indexOf` retorna `-1` quando não encontra
- Confundir `slice` com `substring`

### 🏋️ Exercício + 💡 Solução
Extraia "JavaScript" de "Aprendendo JavaScript é fácil" e transforme em maiúsculas.

```javascript
// Solução
const frase = "Aprendendo JavaScript é fácil";
const palavra = frase.slice(11, 22);
const maiuscula = palavra.toUpperCase(); // 'JAVASCRIPT'
```

🚀 **Desafio extra:** Inverta uma string sem usar reverse().

---

## 📌 Arrays (Básico)

### 🧠 Conceito
Um array é como uma lista de compras. Cada item tem uma posição (índice começando em 0). Você pode adicionar, remover, cortar fatias.

### 💻 Código explicado

```javascript
const nomes = ['João', 'Maria', 'Pedro', 'Ana'];

// ADICIONAR
nomes.push('Carlos');    // adiciona NO FINAL
nomes.unshift('Ariel');  // adiciona NO INÍCIO

// REMOVER
nomes.pop();             // remove ÚLTIMO
nomes.shift();           // remove PRIMEIRO

// CORTAR / FATIAR
nomes.slice(0, 2);       // do índice 0 ao 1

// DESTRUCTURING
const [primeiro, segundo, ...resto] = nomes;

// SPREAD OPERATOR
const novoArray = [...nomes, 'NovoItem'];

// VERIFICAR
nomes instanceof Array;  // true
```

### 🌍 Exemplo prático real

```javascript
const listaDeCompras = ['Arroz', 'Feijão', 'Macarrão', 'Tomate'];
listaDeCompras.push('Alface');      // comprou alface
listaDeCompras.unshift('Café');     // lembrou do café
const ultimo = listaDeCompras.pop(); // remove 'Alface'
```

### ⚠️ Erros comuns
- Índice começa em **0**, não em 1
- Confundir `pop`/`push` (final) com `shift`/`unshift` (início)
- Modificar array sem perceber em funções

### 🏋️ Exercício + 💡 Solução
Crie array com 5 frutas, remova a primeira e adicione uma no final.

```javascript
// Solução
const frutas = ['Maçã', 'Banana', 'Uva', 'Laranja', 'Manga'];
frutas.shift();
frutas.push('Morango');
console.log(frutas); // ['Banana', 'Uva', 'Laranja', 'Manga', 'Morango']
```

🚀 **Desafio extra:** Clone um array sem referência.

---

## 📌 Funções (Básico)

### 🧠 Conceito
Uma função é como uma receita de bolo. Você fornece ingredientes (parâmetros), a cozinha executa os passos (código) e o resultado vai para a mesa (retorno).

### 💻 Código explicado

```javascript
// FUNÇÃO TRADICIONAL
function saudacao(nome) {
    return `Bom dia, ${nome}!`;
}

// PARÂMETRO COM VALOR PADRÃO
function soma(a, b = 1) {
    return a + b;
}

// FUNÇÃO ANÔNIMA
const raiz = function(n) {
    return Math.sqrt(n);
}; // precisa de ;

// ARROW FUNCTION
const raizQuadrada = (n) => Math.sqrt(n);
const dobrar = n => n * 2;
```

### 🌍 Exemplo prático real

```javascript
// Calculadora de preço com desconto
function calcularPreco(precoOriginal, desconto = 0) {
    const valorDesconto = precoOriginal * (desconto / 100);
    return precoOriginal - valorDesconto;
}

const camisa = calcularPreco(120, 15); // R$ 102,00
```

### ⚠️ Erros comuns
- Esquecer o `return` e a função retornar `undefined`
- Não colocar `;` após função anônima
- Arrow functions não têm `arguments` nem `this` próprio

### 🏋️ Exercício + 💡 Solução
Crie função que retorna nome completo com valor padrão para sobrenome.

```javascript
// Solução
const nomeCompleto = (nome, sobrenome = 'Silva') => 
    `${nome} ${sobrenome}`;

console.log(nomeCompleto('João')); // 'João Silva'
console.log(nomeCompleto('Ana', 'Costa')); // 'Ana Costa'
```

🚀 **Desafio extra:** Crie uma função que retorna a média de 3 números.

---

## 📌 Objetos Literais e Factory Functions

### 🧠 Conceito
Um objeto é como uma ficha de cadastro. Cada ficha tem campos (chaves) e valores. Objetos usam nomes como chaves, diferente de arrays que usam números.

### 💻 Código explicado

```javascript
// OBJETO LITERAL
const pessoa = {
    nome: 'Ariel',
    sobrenome: 'Rosas',
    idade: 19,
    falar() {
        console.log(`${this.nome} está falando...`);
    }
};

// Acessar propriedades
pessoa.nome;             // dot notation
pessoa['sobrenome'];     // bracket notation

// FACTORY FUNCTION
function criaPessoa(nome, sobrenome, idade) {
    return { nome, sobrenome, idade };
}
const p1 = criaPessoa('Ana', 'Silva', 25);
```

### 🌍 Exemplo prático real

```javascript
const contaBancaria = {
    titular: 'Maria Santos',
    saldo: 500,
    depositar(valor) {
        if (valor > 0) this.saldo += valor;
    },
    sacar(valor) {
        if (valor <= this.saldo) this.saldo -= valor;
    }
};
```

### ⚠️ Erros comuns
- Confundir objetos com arrays
- Objetos são passados por **referência**
- Esquecer vírgulas entre propriedades

### 🏋️ Exercício + 💡 Solução
Crie objeto `carro` com marca, modelo, ano e método `descricao`.

```javascript
// Solução
const carro = {
    marca: 'Toyota',
    modelo: 'Corolla',
    ano: 2023,
    descricao() {
        return `${this.ano} ${this.marca} ${this.modelo}`;
    }
};
console.log(carro.descricao()); // '2023 Toyota Corolla'
```

🚀 **Desafio extra:** Crie uma factory que gera vários funcionários.

---

## 📌 Primitivos vs Referência

### 🧠 Conceito
Primitivos são como arquivos PDF copiados (cria novo arquivo). Referências são como links para o mesmo arquivo na nuvem (mudar um afeta o outro).

### 💻 Código explicado

```javascript
// PRIMITIVOS - são COPIADOS por valor
let a = 2;
let b = a;
a = 3;
console.log(b); // 2 (b não mudou!)

// REFERÊNCIA - apontam para o MESMO lugar na memória
let obj1 = { nome: 'Ana' };
let obj2 = obj1; // obj2 aponta para obj1
obj1.nome = 'Maria';
console.log(obj2.nome); // 'Maria' (mudou junto!)

// Para COPIAR um objeto
const copia = { ...obj1 };

// COPIAR ARRAY
const nums2 = [...nums1];
```

### 🌍 Exemplo prático real

```javascript
const pedidoOriginal = { item: 'Pizza', quantidade: 2 };
const pedidoCopia = { ...pedidoOriginal };
pedidoCopia.quantidade = 5;
console.log(pedidoOriginal.quantidade); // 2 (intocado!)
```

### ⚠️ Erros comuns
- Modificar array/objeto achando que está criando cópia
- `const` não protege objetos internos
- Spread faz cópia **rasa**

### 🏋️ Exercício + 💡 Solução
Clone um array de 3 números e altere a cópia.

```javascript
// Solução
const original = [10, 20, 30];
const copia = [...original];
copia.push(40);
console.log(original); // [10, 20, 30] (intocado!)
console.log(copia);    // [10, 20, 30, 40]
```

🚀 **Desafio extra:** Crie uma cópia profunda de um objeto aninhado.

---

## 📌 Manipulação do DOM e Eventos

### 🧠 Conceito
O DOM é a "árvore" que representa sua página HTML. JavaScript pode conversar com essa árvore: ler dados, criar elementos, responder a cliques.

### 💻 Código explicado

```javascript
// Selecionar elementos
const form = document.querySelector('.form');
const nomeInput = form.querySelector('.nome');
const resultado = document.querySelector('.resultado');

// Array para guardar dados
const pessoas = [];

// Função que trata o submit
function receberEventoForm(evento) {
    evento.preventDefault(); // IMPEDE recarregar a página!

    const nome = nomeInput.value;
    pessoas.push({ nome });
    resultado.innerHTML += `<p>${nome}</p>`;
}

// Conectar função ao evento submit
form.addEventListener('submit', receberEventoForm);
```

### 🌍 Exemplo prático real

```javascript
const inputTarefa = document.querySelector('#input-tarefa');
const lista = document.querySelector('#lista-tarefas');

function adicionarTarefa() {
    if (!inputTarefa.value) return;

    const li = document.createElement('li');
    li.textContent = inputTarefa.value;
    lista.appendChild(li);
    inputTarefa.value = '';
    inputTarefa.focus();
}
```

### ⚠️ Erros comuns
- Esquecer `preventDefault()` no `submit`
- Selecionar elementos antes do DOM carregar
- Confundir `innerHTML` com `appendChild`

### 🏋️ Exercício + 💡 Solução
Crie formulário com nome e email, exiba na lista ao enviar.

```javascript
// Solução
const form = document.querySelector('form');
const lista = document.querySelector('#resultados');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.querySelector('#nome').value;
    const email = form.querySelector('#email').value;
    lista.innerHTML += `<li>${nome} - ${email}</li>`;
    form.reset();
});
```

🚀 **Desafio extra:** Adicione botão "Excluir" em cada item da lista.
