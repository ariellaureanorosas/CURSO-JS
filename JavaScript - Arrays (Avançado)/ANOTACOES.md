# 📘 JavaScript - Arrays (Avançado)

## 📚 Tópicos deste módulo
- filter, map e reduce
- Encadeamento de métodos
- forEach
- splice (manipulação)
- spread operator e concat
- find, some, every
- sort e reverse
- fill e flat

---

## 📌 filter, map e reduce

### 🧠 Conceito
**filter** é como um filtro de água — deixa passar só o que interessa. **map** é uma máquina de transformação — cada item sai transformado. **reduce** é uma conta de supermercado — soma tudo num total.

### 💻 Código explicado

```javascript
const pessoas = [
    { nome: 'Luiz', idade: 62 },
    { nome: 'Maria', idade: 23 },
    { nome: 'Eduardo', idade: 55 },
    { nome: 'Letícia', idade: 19 },
    { nome: 'Rosana', idade: 82 },
    { nome: 'Wallace', idade: 47 },
];

// FILTER - retorna array filtrado
const maioresDe30 = pessoas.filter(p => p.idade > 30);
const nomesLongos = pessoas.filter(p => p.nome.length > 5);

// MAP - transforma cada elemento
const nomes = pessoas.map(p => p.nome); // ['Luiz', 'Maria', ...]
const comId = pessoas.map((p, i) => ({ ...p, id: i + 1 }));

// REDUCE - reduz a um único valor
const somaIdades = pessoas.reduce((acc, p) => acc + p.idade, 0);
// acc = acumulador, 0 = valor inicial

const maisVelho = pessoas.reduce((acc, p) =>
    acc.idade > p.idade ? acc : p
);
// retorna a pessoa com maior idade
```

### 🌍 Exemplo prático real

```javascript
const vendas = [
    { produto: 'Camiseta', valor: 89, categoria: 'Roupas' },
    { produto: 'Tênis', valor: 350, categoria: 'Roupas' },
    { produto: 'Café', valor: 25, categoria: 'Alimentos' },
    { produto: 'Arroz', valor: 22, categoria: 'Alimentos' },
    { produto: 'Boné', valor: 45, categoria: 'Roupas' }
];

// Total de vendas de roupas
const totalRoupas = vendas
    .filter(v => v.categoria === 'Roupas')
    .reduce((acc, v) => acc + v.valor, 0);
// 484

// Lista com 10% de desconto
const comDesconto = vendas.map(v => ({
    ...v,
    valor: v.valor * 0.9
}));
```

### ⚠️ Erros comuns
- Esquecer valor inicial no `reduce`
- Usar `map` para filtrar ou `filter` para mapear
- Não retornar nada no callback

### 🏋️ Exercício + 💡 Solução
Filtre em estoque, aplique 20% desconto e some o total.

```javascript
// Solução
const produtos = [
    { nome: 'Camiseta', preco: 100, emEstoque: true },
    { nome: 'Calça', preco: 200, emEstoque: false },
    { nome: 'Tênis', preco: 300, emEstoque: true }
];

const total = produtos
    .filter(p => p.emEstoque)
    .map(p => p.preco * 0.8)
    .reduce((acc, v) => acc + v, 0);

console.log(total); // 320
```

🚀 **Desafio extra:** Agrupe produtos por categoria usando reduce.

---

## 📌 Encadeamento de Métodos

### 🧠 Conceito
Você pode encadear vários métodos: o resultado de um vira a entrada do próximo. É como uma linha de montagem.

### 💻 Código explicado

```javascript
const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];

// ENCADEAR filter + map + reduce
const resultado = numeros
    .filter(valor => valor > 10)    // filtra maiores que 10
    .map(valor => valor * 2)       // dobra
    .reduce((acc, valor) => acc + valor); // soma

// Exemplo prático: pessoas
const final = pessoas
    .filter(p => p.idade >= 30)      // só maiores de 30
    .map(p => p.nome)                // só os nomes
    .sort();                          // em ordem alfabética

console.log(final); // ['Eduardo', 'Luiz', 'Rosana', 'Wallace']
```

### 🌍 Exemplo prático real

```javascript
const palavras = ['JavaScript', 'é', 'muito', 'legal'];

// Encadear: filtrar palavras longas, transformar em maiúsculas, unir
const resultado = palavras
    .filter(p => p.length > 3)
    .map(p => p.toUpperCase())
    .join(' ');

console.log(resultado); // 'JAVASCRIPT MUITO LEGAL'
```

### ⚠️ Erros comuns
- Esquecer que cada método retorna algo diferente
- Encadear muitos métodos sem variáveis intermediárias

### 🏋️ Exercício + 💡 Solução
De `[1,2,3,4,5,6,7,8,9,10]`, filtre pares, some 10, multiplique por 2.

```javascript
// Solução
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const resultado = nums
    .filter(n => n % 2 === 0)
    .map(n => n + 10)
    .map(n => n * 2);

console.log(resultado); // [24, 28, 32, 36, 40]
```

🚀 **Desafio extra:** Crie pipeline de transformação com 5 métodos.

---

## 📌 forEach

### 🧠 Conceito
`forEach` executa uma função para cada item. É um loop mais "declarativo", mas não retorna array novo.

### 💻 Código explicado

```javascript
const nums = [1, 2, 3];

nums.forEach((valor, indice, array) => {
    console.log(indice, valor);
    // 0 1
    // 1 2
    // 2 3
});

// forEach não retorna nada
const resultado = nums.forEach(n => n * 2);
console.log(resultado); // undefined

// Diferença com map
const dobrado = nums.map(n => n * 2);
console.log(dobrado); // [2, 4, 6]

// forEach não pode ser quebrado com break
// use some() ou find() para isso
```

### 🌍 Exemplo prático real

```javascript
const tarefas = ['Estudar', 'Lavar louça', 'Ir ao mercado'];

tarefas.forEach((tarefa, i) => {
    console.log(`${i + 1}. ${tarefa}`);
});
// 1. Estudar
// 2. Lavar louça
// 3. Ir ao mercado
```

### ⚠️ Erros comuns
- `forEach` não retorna array (use `map`)
- Não pode usar `break` (use `some` ou `find`)
- Modificar array durante iteração

### 🏋️ Exercício + 💡 Solução
Use forEach para listar produtos com preço.

```javascript
// Solução
const produtos = [
    { nome: 'Camiseta', preco: 89 },
    { nome: 'Tênis', preco: 350 }
];

produtos.forEach((p, i) => {
    console.log(`${i + 1}. ${p.nome} - R$ ${p.preco}`);
});
```

🚀 **Desafio extra:** Simule forEach, filter e map usando apenas for.

---

## 📌 splice (Manipulação de Arrays)

### 🧠 Conceito
`splice` é a "faca suíça" dos arrays: remove, insere e substitui tudo em uma operação.

### 💻 Código explicado

```javascript
// array.splice(índice, quantosRemover, item1, item2...)
const nomes = ['Ana', 'Bob', 'Carlos', 'Diana'];

// REMOVER elementos
nomes.splice(1, 2);         // remove 2 a partir do índice 1
console.log(nomes);          // ['Ana', 'Diana']

// INSERIR sem remover
const nomes2 = ['Ana', 'Bob', 'Carlos'];
nomes2.splice(1, 0, 'Bia'); // insere 'Bia' no índice 1
console.log(nomes2);         // ['Ana', 'Bia', 'Bob', 'Carlos']

// SUBSTITUIR
const nomes3 = ['Ana', 'Bob', 'Carlos'];
nomes3.splice(1, 1, 'Bia', 'Beatriz'); // substitui 1 por 2
console.log(nomes3);        // ['Ana', 'Bia', 'Beatriz', 'Carlos']

// Obter removidos
const nomes4 = ['Ana', 'Bob', 'Carlos'];
const removidos = nomes4.splice(1, 1);
console.log(removidos); // ['Bob']
```

### 🌍 Exemplo prático real

```javascript
const tarefas = ['Estudar JS', 'Lavar louça', 'Ir ao mercado', 'Malhar'];

// Marcar como concluída
const index = tarefas.indexOf('Lavar louça');
tarefas.splice(index, 1, 'Lavar louça ✓');
console.log(tarefas);
// ['Estudar JS', 'Lavar louça ✓', 'Ir ao mercado', 'Malhar']

// Remover tarefa
const i = tarefas.indexOf('Ir ao mercado');
tarefas.splice(i, 1);
```

### ⚠️ Erros comuns
- Confundir `slice` (copia) com `splice` (modifica o original!)
- Parâmetros na ordem errada

### 🏋️ Exercício + 💡 Solução
Substitua 2º item, remova 3º, adicione no fim.

```javascript
// Solução
const compras = ['Arroz', 'Feijão', 'Macarrão', 'Café'];
compras.splice(1, 1, 'Feijão Preto');
compras.splice(2, 1);
compras.push('Leite');
console.log(compras); // ['Arroz', 'Feijão Preto', 'Café', 'Leite']
```

🚀 **Desafio extra:** Implemente sua própria versão de splice.

---

## 📌 Spread Operator e Concat

### 🧠 Conceito
Spread `...` espalha elementos como se fossem escritos um por um. É como abrir uma caixa e espalhar tudo na mesa.

### 💻 Código explicado

```javascript
// SPREAD - concatenar arrays
const a1 = [1, 2, 3];
const a2 = [4, 5, 6];
const a3 = [...a1, ...a2]; // [1,2,3,4,5,6]
const a4 = [...a1, 'texto', ...a2]; // com elemento extra

// COPIAR ARRAY (sem referência!)
const copia = [...a1];
copia.push(4);
// a1 continua [1, 2, 3]

// CONCAT (forma antiga)
const concatenado = a1.concat(a2, [7, 8, 9], 'Ariel');

// SPREAD em objeto
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
// { a: 1, b: 2, c: 3 }
```

### 🌍 Exemplo prático real

```javascript
// Unir listas de tasks
const backendTasks = ['API REST', 'Database', 'Auth'];
const frontendTasks = ['Components', 'Styling', 'Testing'];
const allTasks = [...backendTasks, ...frontendTasks];

// Prioritárias no início
const prioritarias = ['Deploy', ...allTasks];
```

### ⚠️ Erros comuns
- Spread faz cópia **rasa** (objetos internos ainda são referência)
- Confundir rest com spread

### 🏋️ Exercício + 💡 Solução
Una duas turmas, adicione alguém no meio.

```javascript
// Solução
const turmaA = ['Ana', 'Bob'];
const turmaB = ['Carlos', 'Diana'];
const todos = [...turmaA, 'Edu', ...turmaB];
console.log(todos); // ['Ana', 'Bob', 'Edu', 'Carlos', 'Diana']
```

🚀 **Desafio extra:** Mescle dois objetos, o segundo sobrescreve o primeiro.

---

## 📌 find, some, every

### 🧠 Conceito
**find** encontra o primeiro que satisfaz. **some** verifica se algum satisfaz. **every** verifica se todos satisfazem.

### 💻 Código explicado

```javascript
const usuarios = [
    { id: 1, nome: 'Ana', admin: true },
    { id: 2, nome: 'Bob', admin: false },
    { id: 3, nome: 'Carlos', admin: false }
];

// FIND - retorna o PRIMEIRO que encontra
const encontrado = usuarios.find(u => u.id === 2);
console.log(encontrado.nome); // 'Bob'

// SOME - retorna true se ALGUM satisfaz
const temAdmin = usuarios.some(u => u.admin);
console.log(temAdmin); // true

// EVERY - retorna true se TODOS satisfazem
const todosAtivos = usuarios.every(u => u.admin === false);
console.log(todosAtivos); // false

// FIND INDEX - retorna o ÍNDICE
const index = usuarios.findIndex(u => u.id === 2);
console.log(index); // 1
```

### 🌍 Exemplo prático real

```javascript
const produtos = [
    { nome: 'Notebook', preco: 3500 },
    { nome: 'Mouse', preco: 50 },
    { nome: 'Teclado', preco: 200 }
];

// Verificar se existe produto caro
const temCaro = produtos.some(p => p.preco > 1000);
console.log(temCaro); // true

// Encontrar produto específico
const teclado = produtos.find(p => p.nome === 'Teclado');

// Verificar se todos têm preço
const todosTemPreco = produtos.every(p => p.preco > 0);
console.log(todosTemPreco); // true
```

### ⚠️ Erros comuns
- `find` retorna `undefined` se não encontrar
- `some` e `every` retornam boolean

### 🏋️ Exercício + 💡 Solução
Encontre o primeiro produto em promoção.

```javascript
// Solução
const produtos = [
    { nome: 'Camiseta', promocao: false },
    { nome: 'Tênis', promocao: true },
    { nome: 'Boné', promocao: true }
];

const emPromo = produtos.find(p => p.promocao);
console.log(emPromo.nome); // 'Tênis'
```

🚀 **Desafio extra:** Verifique se todos os emails são válidos.

---

## 📌 sort e reverse

### 🧠 Conceito
`sort` ordena elementos como **strings** por padrão. Para números, precisa de função de comparação. `reverse` inverte a ordem.

### 💻 Código explicado

```javascript
// SORT com números (precisa de função!)
const nums = [3, 1, 10, 5, 2];
nums.sort((a, b) => a - b); // crescente: [1, 2, 3, 5, 10]
nums.sort((a, b) => b - a); // decrescente: [10, 5, 3, 2, 1]

// SORT com objetos
const pessoas = [
    { nome: 'Zeca', idade: 30 },
    { nome: 'Ana', idade: 20 },
    { nome: 'Beto', idade: 25 }
];

pessoas.sort((a, b) => a.idade - b.idade); // por idade
pessoas.sort((a, b) => a.nome.localeCompare(b.nome)); // por nome

// REVERSE
const arr = [1, 2, 3];
arr.reverse(); // [3, 2, 1]

// ATENÇÃO: sort() MUTA o array original!
// Para não mutar, copie primeiro
const ordenado = [...nums].sort();
```

### 🌍 Exemplo prático real

```javascript
const alunos = [
    { nome: 'Ana', nota: 8 },
    { nome: 'Bob', nota: 5 },
    { nome: 'Carlos', nota: 9 }
];

// Ordenar por nota (maior para menor)
alunos.sort((a, b) => b.nota - a.nota);
// Carlos, Ana, Bob

// Ordenar por nome
alunos.sort((a, b) => a.nome.localeCompare(b.nome));
// Ana, Bob, Carlos
```

### ⚠️ Erros comuns
- `sort()` ordena como strings por padrão (10 vem antes de 2!)
- `sort()` e `reverse()` **mutam** o original

### 🏋️ Exercício + 💡 Solução
Ordene produtos por preço crescente.

```javascript
// Solução
const produtos = [
    { nome: 'Tênis', preco: 350 },
    { nome: 'Camiseta', preco: 89 },
    { nome: 'Boné', preco: 45 }
];

produtos.sort((a, b) => a.preco - b.preco);
// Boné, Camiseta, Tênis
```

🚀 **Desafio extra:** Ordene por múltiplos critérios (nome E preço).

---

## 📌 fill e flat

### 🧠 Conceito
`fill` preenche posições do array com um valor. `flat` achata arrays aninhados.

### 💻 Código explicado

```javascript
// FILL - preencher
const arr = new Array(5);
arr.fill(0); // [0, 0, 0, 0, 0]

const nums = [1, 2, 3, 4, 5];
nums.fill(0, 1, 3); // [1, 0, 0, 4, 5]
// fill(valor, inicio, fim)

// FLAT - achatar
const aninhado = [1, [2, 3], [4, [5, 6]]];
aninhado.flat();       // [1, 2, 3, 4, [5, 6]]
aninhado.flat(2);      // [1, 2, 3, 4, 5, 6]
aninhado.flat(Infinity); // achata tudo

// FLATMAP - map + flat
const frases = ['Olá mundo', 'Hello world'];
const palavras = frases.flatMap(f => f.split(' '));
// ['Olá', 'mundo', 'Hello', 'world']
```

### 🌍 Exemplo prático real

```javascript
// Criar array pré-preenchido
const diasUteis = new Array(5).fill('Dia útil');

// Achatar níveis de categorias
const categorias = [
    'Eletrônicos',
    ['Celulares', ['Smartphones', 'Tablets']],
    ['Eletrodomésticos', ['Geladeiras', 'Fogões']]
];

const achatado = categorias.flat(Infinity);
// ['Eletrônicos', 'Celulares', 'Smartphones', 'Tablets', ...]

// flatMap para pegar alunos e suas notas
const turmas = [
    { turma: 'A', alunos: ['Ana', 'Bob'] },
    { turma: 'B', alunos: ['Carlos', 'Diana'] }
];

const todosAlunos = turmas.flatMap(t => t.alunos);
// ['Ana', 'Bob', 'Carlos', 'Diana']
```

### ⚠️ Erros comuns
- `fill` modifica o array original
- `flat` sem argumento só achata um nível

### 🏋️ Exercício + 💡 Solução
Crie array de 5 posições com valor 10, depois achate.

```javascript
// Solução
const aninhado = [[1, 2], [3, 4], [5]];
const preencher = new Array(3).fill([10, 20]);
const achatado = aninhado.flat();

console.log(preencher); // [[10, 20], [10, 20], [10, 20]]
console.log(achatado); // [1, 2, 3, 4, 5]
```

🚀 **Desafio extra:** Use flatMap para extrair todos os valores de um objeto aninhado.
