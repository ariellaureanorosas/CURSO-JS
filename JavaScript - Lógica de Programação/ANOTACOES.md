# 📘 JavaScript - Lógica de Programação

## 📚 Tópicos deste módulo
- Operadores de Comparação e Lógicos
- Valores Falsy
- Estruturas Condicionais (if/else/switch)
- Operador Ternário
- Dates (Datas)
- Escopo de Variáveis (var vs let)
- Desestruturação (Destructuring)
- Loops (for, while, do-while)
- Loops Avançados (for...in, for...of)
- Continue e Break
- Try, Catch e Tratamento de Erros
- setInterval e setTimeout
- localStorage

---

## 📌 Operadores de Comparação e Lógicos

### 🧠 Conceito
Comparações são perguntas de sim ou não. `==` compara só o valor, `===` compara valor E tipo (sempre prefira este). Operadores lógicos combinam respostas.

### 💻 Código explicado

```javascript
// COMPARAÇÃO
10 == '10';   // true (converteu string para number)
10 === '10';  // false (tipo diferente!)
5 != '5';    // false
5 !== '5';    // true

// OPERADORES LÓGICOS
true && true;   // true (ambos verdadeiros)
true && false;  // false
true || false;  // true (pelo menos um)
false || false; // false
!true;          // false (inverte)
!!true;         // true (dupla negação)

// VALORES FALSY
// false, 0, '', "", ``, null, undefined, NaN
if (!null) console.log('null é falsy');
```

### 🌍 Exemplo prático real

```javascript
function podeDirigir(idade, cnhValida) {
    return idade >= 18 && cnhValida === true;
}

console.log(podeDirigir(20, true)); // true
console.log(podeDirigir(17, true)); // false (menor de idade)
```

### ⚠️ Erros comuns
- Usar `==` em vez de `===` (pode dar bug)
- Esquecer que `0` e `''` são falsy
- Confundir `&&` com `||`

### 🏋️ Exercício + 💡 Solução
Crie função que valida login (email: "admin@email.com", senha: "123456").

```javascript
// Solução
const login = (email, senha) => {
    return email === 'admin@email.com' && senha === '123456'
        ? 'Login autorizado'
        : 'Credenciais inválidas';
};
```

🚀 **Desafio extra:** Valide se um usuário pode assistir filme baseado em idade.

---

## 📌 Estruturas Condicionais (if/else)

### 🧠 Conceito
É como um sistema de triagem. "Temperatura > 38?" → sim vai para sala A. Se nenhuma for verdadeira, cai no `else` final.

### 💻 Código explicado

```javascript
const hora = 14;

if (hora >= 0 && hora <= 11) {
    console.log('Bom dia');
} else if (hora >= 12 && hora <= 17) {
    console.log('Boa tarde');
} else if (hora >= 18 && hora <= 23) {
    console.log('Boa noite');
} else {
    console.log('Hora inválida');
}
```

### 🌍 Exemplo prático real

```javascript
function classificarImc(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25)   return 'Peso normal';
    if (imc < 30)   return 'Sobrepeso';
    return 'Obesidade';
}
```

### ⚠️ Erros comuns
- Usar `else if` sem `if` antes
- Colocar `;` depois do `if` e usar `else`
- Condições com lógica invertida

### 🏋️ Exercício + 💡 Solução
Crie função que retorna "Aprovado" (>=70), "Recuperação" (>=50) ou "Reprovado".

```javascript
// Solução
const resultado = (nota) => {
    if (nota >= 70) return 'Aprovado';
    if (nota >= 50) return 'Recuperação';
    return 'Reprovado';
};
```

🚀 **Desafio extra:** Crie calculadora de frete baseada em peso e distância.

---

## 📌 Switch e Operador Ternário

### 🧠 Conceito
`switch` é como um menu de restaurante. O `break` evita que "caia" para o próximo caso. Ternário é para condições simples.

### 💻 Código explicado

```javascript
// SWITCH
const dia = 3;
switch (dia) {
    case 0: console.log('Domingo'); break;
    case 1: console.log('Segunda'); break;
    case 2: console.log('Terça'); break;
    case 3: console.log('Quarta'); break;
    case 4: console.log('Quinta'); break;
    case 5: console.log('Sexta'); break;
    case 6: console.log('Sábado'); break;
    default: console.log('Inválido');
}

// Forma mais limpa com array
const nomesDias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
console.log(nomesDias[dia]);

// TERNÁRIO
const pontuacao = 999;
const nivel = pontuacao >= 1000 ? 'VIP' : 'Normal';
```

### 🌍 Exemplo prático real

```javascript
function calcularFrete(peso) {
    switch (true) {
        case peso <= 1: return 'R$ 10,00';
        case peso <= 5: return 'R$ 25,00';
        case peso <= 10: return 'R$ 50,00';
        default: return 'R$ 100,00';
    }
}
```

### ⚠️ Erros comuns
- Esquecer `break` e "cair" no próximo caso
- Usar ternário para condições complexas

### 🏋️ Exercício + 💡 Solução
Retorne o nome do mês dado o número (1 = Janeiro).

```javascript
// Solução
const mes = (n) => {
    switch (n) {
        case 1: return 'Janeiro';
        case 2: return 'Fevereiro';
        case 3: return 'Março';
        case 4: return 'Abril';
        case 5: return 'Maio';
        case 6: return 'Junho';
        case 7: return 'Julho';
        case 8: return 'Agosto';
        case 9: return 'Setembro';
        case 10: return 'Outubro';
        case 11: return 'Novembro';
        case 12: return 'Dezembro';
        default: return 'Mês inválido';
    }
};
```

🚀 **Desafio extra:** Crie um menu de restaurante com switch.

---

## 📌 Dates (Datas)

### 🧠 Conceito
`Date` é um objeto que representa um momento no tempo. Internamente, JS conta milissegundos desde 01/01/1970.

### 💻 Código explicado

```javascript
// DATA ATUAL
const agora = new Date();

// DATA ESPECÍFICA
const natal = new Date('2026-12-25 00:00:00');
const data = new Date(2026, 11, 25); // ATENÇÃO: mês 11 = Dezembro!

// MÉTODOS GET
agora.getDate();            // dia do mês (1-31)
agora.getMonth() + 1;       // mês (0-11, então +1!)
agora.getFullYear();         // ano
agora.getHours();            // hora
agora.getMinutes();          // minutos
agora.getDay();             // dia da semana (0=Dom, 6=Sáb)

// FORMATAR
function formatarData(data) {
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    return `${dia}/${mes}/${data.getFullYear()}`;
}

// FORMA MODERNA
agora.toLocaleString('pt-BR', {
    dateStyle: 'full',
    timeStyle: 'short'
});
```

### 🌍 Exemplo prático real

```javascript
function calcularIdade(nascimento) {
    const hoje = new Date();
    const nasc = new Date(nascimento);
    let idade = hoje.getFullYear() - nasc.getFullYear();
    if (hoje.getMonth() < nasc.getMonth()) idade--;
    return idade;
}
```

### ⚠️ Erros comuns
- Esquecer que `getMonth()` retorna 0-11
- Confundir `getDate()` com `getDay()`
- Não usar `padStart` para datas

### 🏋️ Exercício + 💡 Solução
Crie função que mostra a data formatada como "09/04/2026".

```javascript
// Solução
function formatarData(data) {
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
}
```

🚀 **Desafio extra:** Crie um cronômetro com Iniciar, Pausar e Zerar.

---

## 📌 Escopo de Variáveis (var vs let)

### 🧠 Conceito
`let` respeita **blocos** `{ }`. `var` só respeita **funções**. `var` atravessa paredes, `let` fica preso dentro da caixa.

### 💻 Código explicado

```javascript
// var vaza do if
if (true) {
    var testVar = 'escapa';
}
console.log(testVar); // 'escapa' (vazou!)

// let fica preso no bloco
if (true) {
    let testLet = 'preso';
}
// console.log(testLet); // ERRO!

// for com var (problema)
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 1000); // mostra 3, 3, 3
}

// for com let (correto)
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log(j), 1000); // mostra 0, 1, 2
}
```

### 🌍 Exemplo prático real

```javascript
// PROBLEMA com var em event listeners
for (var i = 0; i < botoes.length; i++) {
    botoes[i].onclick = () => console.log(i); // todos mostram o último!
}

// CORREÇÃO com let
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = () => console.log(i); // cada um mostra seu índice
}
```

### ⚠️ Erros comuns
- Loop com `var` não funciona em callbacks
- Usar `var` por costume

### 🏋️ Exercício + 💡 Solução
Use `let` para mostrar o índice correto de 5 botões.

```javascript
// Solução
for (let i = 0; i < 5; i++) {
    setTimeout(() => console.log(`Botão ${i}`), 1000);
}
// Todos os índices são corretos: 0, 1, 2, 3, 4
```

🚀 **Desafio extra:** Refatore código com `var` para `let/const`.

---

## 📌 Desestruturação (Destructuring)

### 🧠 Conceito
Desestruturação é como desembalar uma caixa. Você "estende" o conteúdo e coloca cada item em uma variável separada.

### 💻 Código explicado

```javascript
// DESTRUCTURING DE ARRAY
const nums = [1, 2, 3, 4, 5];
const [a, b, ...resto] = nums;
// a = 1, b = 2, resto = [3, 4, 5]

// PULAR elementos
const [primeiro, , terceiro] = nums;
// primeiro = 1, terceiro = 3

// DESTRUCTURING DE OBJETO
const pessoa = { nome: 'Ana', idade: 28, cidade: 'SP' };
const { nome, cidade } = pessoa;
// nome = 'Ana', cidade = 'SP'

// RENOMEAR
const { nome: n, idade: i } = pessoa;

// VALOR PADRÃO
const { profissao = 'Não definida' } = pessoa;

// TROCAR VARIÁVEIS
let x = 'A', y = 'B';
[x, y] = [y, x]; // x = 'B', y = 'A'
```

### 🌍 Exemplo prático real

```javascript
const dadosApi = {
    nome: 'Maria Silva',
    email: 'maria@email.com',
    empresa: { cnpj: '12.345.678/0001' }
};

const { nome, email, empresa: { cnpj } } = dadosApi;
console.log(`${nome} - CNPJ: ${cnpj}`);
```

### ⚠️ Erros comuns
- Array usa posição, objeto usa nome
- Esquecer o spread operator `...`

### 🏋️ Exercício + 💡 Solução
Extraia x e z de `[10, 20, 30]` (pulando y).

```javascript
// Solução
const coords = [10, 20, 30];
const [x, , z] = coords;
console.log(x, z); // 10 30
```

🚀 **Desafio extra:** Crie função que recebe objeto config e retorna string de conexão.

---

## 📌 Loops (for, while, do-while)

### 🧠 Conceito
Loops são como marcar uma página para ler de novo. `for` quando sabe quantas vezes. `while` quando lê "enquanto tiver luz".

### 💻 Código explicado

```javascript
// FOR clássico
for (let i = 0; i < 5; i++) {
    console.log(i); // 0, 1, 2, 3, 4
}

// FOR em array
for (let i = 0; i < nomes.length; i++) {
    console.log(nomes[i]);
}

// WHILE - verifica ANTES
let contador = 0;
while (contador < 3) {
    console.log(contador);
    contador++;
}

// DO-WHILE - executa ANTES de verificar
let x = 0;
do {
    console.log(x);
    x++;
} while (x < 3);

// Número aleatório
function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

### 🌍 Exemplo prático real

```javascript
// Simular dado até tirar 6
let dado;
do {
    dado = Math.floor(Math.random() * 6) + 1;
    console.log(`Saiu: ${dado}`);
} while (dado !== 6);

// Somar gastos
const gastos = [45, 30, 120, 80];
let total = 0;
for (let i = 0; i < gastos.length; i++) {
    total += gastos[i];
}
```

### ⚠️ Erros comuns
- Esquecer `contador++` e criar loop infinito
- Confundir `while` com `do-while`

### 🏋️ Exercício + 💡 Solução
Countdown de 10 até 1 com "Feliz Ano Novo!".

```javascript
// Solução
let n = 10;
while (n > 0) {
    console.log(n);
    n--;
}
console.log('Feliz Ano Novo!');
```

🚀 **Desafio extra:** Jogo de adivinhação (1-100).

---

## 📌 Loops Avançados (for...in, for...of)

### 🧠 Conceito
`for...in` lê **etiquetas** (índices/chaves). `for...of` **tira itens** da gaveta. `forEach` executa função para cada item.

### 💻 Código explicado

```javascript
// FOR...IN - retorna ÍNDICE ou CHAVE
const obj = { a: 1, b: 2, c: 3 };
for (let chave in obj) {
    console.log(chave, obj[chave]); // 'a 1', 'b 2', 'c 3'
}

// FOR...OF - retorna VALOR
const nums = [10, 20, 30];
for (let valor of nums) {
    console.log(valor); // 10, 20, 30
}

// forEach
nomes.forEach((valor, indice, array) => {
    console.log(indice, valor);
});

// continue e break
for (let n of [1, 2, 3, 4, 5]) {
    if (n === 3) continue; // pula o 3
    if (n === 4) break;    // para no 4
    console.log(n); // 1, 2
}
```

### 🌍 Exemplo prático real

```javascript
const produto = {
    nome: 'Notebook',
    preco: 3500,
    estoque: 15
};

for (let chave in produto) {
    console.log(`${chave}: ${produto[chave]}`);
}
```

### ⚠️ Erros comuns
- `for...in` em arrays retorna índices, não valores
- `for...of` não funciona em objetos

### 🏋️ Exercício + 💡 Solução
Imprima nomes com mais de 4 letras usando for...of.

```javascript
// Solução
const nomes = ['Ana', 'Carolina', 'Bob', 'Diana'];
for (let nome of nomes) {
    if (nome.length > 4) console.log(nome);
}
```

🚀 **Desafio extra:** Use for...in para copiar propriedades (exceto senha).

---

## 📌 Try, Catch e Tratamento de Erros

### 🧠 Conceito
`try` tenta uma tarefa. Se der errado, `catch` apanha o erro. `finally` sempre roda. `throw` é jogar um erro quando algo não faz sentido.

### 💻 Código explicado

```javascript
// TRATAMENTO BÁSICO
try {
    console.log(naoExisto);
} catch (erro) {
    console.log('Algo deu errado:', erro.message);
}

// LANÇAR ERRO PERSONALIZADO
function somar(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError('Ambos precisam ser números');
    }
    return a + b;
}

try {
    console.log(somar(10, 5));  // 15
    console.log(somar('a', 5)); // LANÇA ERRO
} catch (erro) {
    console.log('Erro:', erro.message);
}

// FINALLY - sempre executa
try {
    console.log('Tentar');
} catch {
    console.log('Pegar erro');
} finally {
    console.log('Sempre rodo');
}
```

### 🌍 Exemplo prático real

```javascript
function fazerLogin(email, senha) {
    try {
        if (!email.includes('@')) throw new Error('Email inválido');
        if (senha.length < 6) throw new Error('Senha curta');
        return 'Login realizado!';
    } catch (erro) {
        return `Erro: ${erro.message}`;
    }
}
```

### ⚠️ Erros comuns
- Engolir erros sem fazer nada
- Lançar strings em vez de objetos Error

### 🏋️ Exercício + 💡 Solução
Lança erro se divisor for zero.

```javascript
// Solução
function dividir(a, b) {
    if (b === 0) throw new Error('Divisão por zero');
    return a / b;
}

try {
    console.log(dividir(10, 2)); // 5
    console.log(dividir(10, 0)); // lança erro
} catch (e) {
    console.log(e.message);
}
```

🚀 **Desafio extra:** Valide formulário com múltiplos erros em array.

---

## 📌 setInterval e setTimeout

### 🧠 Conceito
`setTimeout` é um despertador — agenda tarefa para daqui a X ms. `setInterval` é alarme que repete — toca a cada X ms.

### 💻 Código explicado

```javascript
// setTimeout - executa UMA vez após o delay
setTimeout(() => {
    console.log('Executou após 2 segundos!');
}, 2000);

// setInterval - executa REPETIDAMENTE
const idInterval = setInterval(() => {
    console.log(new Date().toLocaleTimeString());
}, 1000);

// CANCELAR
setTimeout(() => {
    clearInterval(idInterval);
    console.log('Intervalo parado!');
}, 5000);

// Relógio com botões
function atualizarRelogio() {
    const timer = document.querySelector('.timer');
    let segundos = 0;
    let intervalo;

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('iniciar')) {
            intervalo = setInterval(() => {
                segundos++;
                timer.textContent = new Date(segundos * 1000)
                    .toISOString().substring(11, 19);
            }, 1000);
        }
        if (e.target.classList.contains('pausar')) {
            clearInterval(intervalo);
        }
        if (e.target.classList.contains('zerar')) {
            clearInterval(intervalo);
            segundos = 0;
            timer.textContent = '00:00:00';
        }
    });
}
```

### 🌍 Exemplo prático real

```javascript
// Notificação que some após 3 segundos
function mostrarNotificacao(msg) {
    const notif = document.createElement('div');
    notif.textContent = msg;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// Countdown
let tempo = 10;
const id = setInterval(() => {
    console.log(tempo);
    tempo--;
    if (tempo < 0) {
        clearInterval(id);
        console.log('Tempo esgotado!');
    }
}, 1000);
```

### ⚠️ Erros comuns
- Não guardar ID do `setInterval`
- Esquecer `clearInterval` e ter múltiplos intervalos

### 🏋️ Exercício + 💡 Solução
Countdown de 10 segundos.

```javascript
// Solução
let tempo = 10;
const id = setInterval(() => {
    console.log(tempo);
    tempo--;
    if (tempo < 0) {
        clearInterval(id);
        console.log('Tempo esgotado!');
    }
}, 1000);
```

🚀 **Desafio extra:** Jogo de clicar 20 vezes em 10 segundos.

---

## 📌 localStorage

### 🧠 Conceito
`localStorage` é como um armário na casa do navegador. As coisas ficam salvas mesmo fechando o navegador. Só guarda textos, então objetos precisam de JSON.

### 💻 Código explicado

```javascript
// SALVAR
localStorage.setItem('nome', 'Ariel');
localStorage.setItem('idade', '19');

// LER
const nome = localStorage.getItem('nome');
console.log(nome); // 'Ariel'

// REMOVER
localStorage.removeItem('nome');

// SALVAR OBJETO (serializar!)
const tarefa = { texto: 'Estudar JS', concluida: false };
localStorage.setItem('tarefa', JSON.stringify(tarefa));

// LER OBJETO (deserializar!)
const lida = JSON.parse(localStorage.getItem('tarefa'));

// Lista de tarefas persistente
function salvarTarefas(lista) {
    localStorage.setItem('tarefas', JSON.stringify(lista));
}

function carregarTarefas() {
    const salvas = localStorage.getItem('tarefas');
    return salvas ? JSON.parse(salvas) : [];
}
```

### 🌍 Exemplo prático real

```javascript
function adicionarAoCarrinho(produto) {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho.push(produto);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function verCarrinho() {
    return JSON.parse(localStorage.getItem('carrinho')) || [];
}
```

### ⚠️ Erros comuns
- Tentar salvar objeto sem `JSON.stringify`
- Esquecer `JSON.parse` ao ler
- `localStorage` só aceita strings

### 🏋️ Exercício + 💡 Solução
Contador de visitas persistente.

```javascript
// Solução
let visitas = Number(localStorage.getItem('visitas') || 0);
visitas++;
localStorage.setItem('visitas', visitas);
console.log(`Você visitou ${visitas} vez(es)`);
```

🚀 **Desafio extra:** Sistema de notas salvo no localStorage.
