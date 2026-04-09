# 📘 JavaScript - Funções (Avançado)

## 📚 Tópicos deste módulo
- Functions: Declaração, Expressão e Arrow Functions
- First-Class Objects
- Parâmetros e Rest/Spread
- Return e Closures
- Escopo Léxico
- Callbacks
- IIFE (Immediately Invoked Function Expression)
- Factory Functions e Getters/Setters
- Constructor Functions
- Função Recursiva
- Generators (Funções Geradoras)

---

## 📌 Functions: Declaração, Expressão e Arrow

### 🧠 Conceito
Funções são "cidadãos de primeira classe" — podem ser armazenadas em variáveis, passadas como argumento, retornadas por outras funções. Existem três formas principais.

### 💻 Código explicado

```javascript
// DECLARAÇÃO (Function Hoisting - pode chamar antes)
falaOi();
function falaOi() {
    console.log("Oi");
}

// EXPRESSÃO (atribuída a variável)
const souUmDado = function() {
    console.log("Sou um dado");
};
souUmDado();

// PASSAR FUNÇÃO COMO ARGUMENTO
function executaFuncao(funcao) {
    funcao();
}
executaFuncao(souUmDado);

// ARROW FUNCTION
const funcaoArrow = () => {
    console.log('Sou uma arrow function');
};
funcaoArrow();

// ARROW SIMPLIFICADO
const dobrar = n => n * 2;

// DENTRO DE OBJETO
const obj = {
    falar() {
        console.log('Oi');
    }
};
obj.falar();
```

### 🌍 Exemplo prático real

```javascript
const processar = (fn) => fn();
const resultado = processar(() => Math.random() * 10);
console.log(resultado);
```

### ⚠️ Erros comuns
- Arrow functions não têm `this` próprio
- Arrow functions não têm `arguments`
- Não colocar `;` após função anônima

### 🏋️ Exercício + 💡 Solução
Crie função que recebe nome e callback, executa o callback com o nome.

```javascript
// Solução
const cumprimentar = (nome, callback) => {
    callback(`Olá, ${nome}!`);
};

cumprimentar('Maria', (msg) => console.log(msg));
```

🚀 **Desafio extra:** Crie uma calculadora usando arrow functions.

---

## 📌 Parâmetros e Rest/Spread

### 🧠 Conceito
Parâmetros são os "buracos" que você preenche ao chamar. `...rest` é uma "caixa coletora" que guarda tudo que sobra. `spread` espalha elementos.

### 💻 Código explicado

```javascript
// PARÂMETRO COM VALOR PADRÃO
function saudar(nome = 'Visitante', hora = 12) {
    return `Olá ${nome}, são ${hora}h`;
}

// DESESTRUTURAÇÃO DE OBJETO COMO PARÂMETRO
function mostrarUsuario({ nome, email, role = 'user' }) {
    console.log(nome, email, role);
}
mostrarUsuario({ nome: 'Ana', email: 'ana@x.com' });

// DESESTRUTURAÇÃO DE ARRAY COMO PARÂMETRO
function processar([a, b, c]) {
    console.log(a + b + c);
}
processar([1, 2, 3]); // 6

// REST PARAMETERS (...rest)
function soma(...nums) {
    return nums.reduce((acc, n) => acc + n, 0);
}
soma(1, 2, 3, 4, 5); // 15

// CONTA COM REST
function conta(operador, acumulador, ...numeros) {
    for (const num of numeros) {
        if (operador === '+') acumulador += num;
        if (operador === '*') acumulador *= num;
    }
    return acumulador;
}
conta('+', 1, 2, 3, 4, 5); // 15
```

### 🌍 Exemplo prático real

```javascript
function calculadora(operacao, ...valores) {
    return valores.reduce((acc, val) => {
        if (operacao === 'soma') return acc + val;
        if (operacao === 'media') return acc + val / valores.length;
        return acc;
    }, 0);
}
calculadora('soma', 10, 20, 30); // 60
```

### ⚠️ Erros comuns
- `arguments` não funciona em arrow functions
- Confundir rest (`...`) com spread

### 🏋️ Exercício + 💡 Solução
Crie função que recebe config `{ host, porta, banco }` e retorna string.

```javascript
// Solução
const conectar = ({ host = 'localhost', porta = 3306, banco }) =>
    `mysql://${host}:${porta}/${banco}`;

conectar({ banco: 'meu_banco' });
// mysql://localhost:3306/meu_banco
```

🚀 **Desafio extra:** Soma de pares e ímpares separadamente com rest.

---

## 📌 Return e Closures

### 🧠 Conceito
`return` retorna um valor e termina a função. Closure é quando uma função "lembra" das variáveis do lugar onde foi criada, mesmo depois de fechado.

### 💻 Código explicado

```javascript
// RETURN
function soma(a, b) {
    return a + b; // retorna e para
}

// RETURN COM FUNÇÃO INTERNA (Closure)
function falaFrase(comeco) {
    function falaResto(resto) {
        return comeco + ' ' + resto;
    }
    return falaResto;
}

const olaMundo = falaFrase('Olá');
console.log(olaMundo('Mundo!')); // 'Olá Mundo!'

// CLOSURE - lembra do ambiente onde foi criada
function retornaFuncao(nome) {
    return function() {
        return nome; // 'nome' foi definido em 'retornaFuncao'
    };
}

const funcao1 = retornaFuncao('Ana');
const funcao2 = retornaFuncao('Pedro');
console.log(funcao1()); // 'Ana' (lembrou!)
console.log(funcao2()); // 'Pedro' (outra closure!)
```

### 🌍 Exemplo prático real

```javascript
// Cache/memória temporária
function criarCache() {
    const cache = {}; // privado
    return {
        get: (chave) => cache[chave],
        set: (chave, valor) => { cache[chave] = valor; }
    };
}

const minhaCache = criarCache();
minhaCache.set('usuario', { nome: 'Ana' });
console.log(minhaCache.get('usuario')); // { nome: 'Ana' }
```

### ⚠️ Erros comuns
- Esquecer o `return` (retorna undefined)
- Closure "congela" o valor no momento da criação

### 🏋️ Exercício + 💡 Solução
Crie função `criarCalculadora` com métodos somar, subtrair e get.

```javascript
// Solução
function criarCalculadora() {
    let resultado = 0;
    return {
        somar: (n) => { resultado += n; },
        subtrair: (n) => { resultado -= n; },
        get: () => resultado
    };
}

const calc = criarCalculadora();
calc.somar(10);
calc.subtrair(3);
console.log(calc.get()); // 7
```

🚀 **Desafio extra:** Crie um memoizador que cacheia resultados de funções.

---

## 📌 Escopo Léxico

### 🧠 Conceito
Escopo léxico é quando uma função procura variáveis de dentro para fora, olhando os escopos mais próximos primeiro.

### 💻 Código explicado

```javascript
const nome = 'Global';

function externa() {
    const nome = 'Externo';
    function interna() {
        const nome = 'Interno';
        console.log(nome); // mostra 'Interno' (mais próximo)
    }
    interna();
}
externa(); // mostra 'Interno'

// Sem variável interna
function externa2() {
    const nome = 'Externo';
    function interna2() {
        console.log(nome); // mostra 'Externo' (encontra no escopo pai)
    }
    interna2();
}
externa2(); // mostra 'Externo'
```

### 🌍 Exemplo prático real

```javascript
function criarContador() {
    let contagem = 0; // Closure
    return {
        increment: () => contagem++,
        get: () => contagem
    };
}

const contador = criarContador();
contador.increment();
contador.increment();
console.log(contador.get()); // 2
```

### ⚠️ Erros comuns
- Não entender a ordem de busca (dentro → fora → global)
- Esquecer que closures mantêm referência

### 🏋️ Exercício + 💡 Solução
Mostre qual valor aparece ao executar.

```javascript
// Solução
const x = 'Global';
function a() {
    const x = 'A';
    function b() {
        const x = 'B';
        console.log(x); // B (mais próximo)
    }
    b();
}
a();
```

🚀 **Desafio extra:** Crie contador privado que não pode ser alteradoexternamente.

---

## 📌 Callbacks

### 🧠 Conceito
Callback é "depois que terminar, me liga de volta". É passar uma função como argumento para outra função executar depois.

### 💻 Código explicado

```javascript
// CALLBACK
function f1(callback) {
    setTimeout(() => {
        console.log('f1 executou');
        if (callback) callback();
    }, 1000);
}

function f2(callback) {
    setTimeout(() => {
        console.log('f2 executou');
        if (callback) callback();
    }, 500);
}

// ENCADEAR callbacks
f1(() => {
    f2(() => {
        console.log('Tudo terminou!');
    });
});

// FUNÇÃO QUE RECEBE CALLBACK
function executarOperacao(dados, sucesso, erro) {
    if (dados.valido) {
        sucesso(dados.resultado);
    } else {
        erro('Dados inválidos');
    }
}
```

### 🌍 Exemplo prático real

```javascript
function uploadImagem(file, onSucesso, onErro) {
    setTimeout(() => {
        if (file.size > 5 * 1024 * 1024) {
            onErro('Arquivo muito grande (máx 5MB)');
            return;
        }
        onSucesso('Upload concluído!');
    }, 2000);
}

uploadImagem(
    { size: 3000000, name: 'foto.jpg' },
    (msg) => console.log('✓', msg),
    (erro) => console.log('✗', erro)
);
```

### ⚠️ Erros comuns
- Esquecer de verificar `if (callback)` antes de chamar
- Callback hell (muitos níveis aninhados)

### 🏋️ Exercício + 💡 Solução
Crie `processarPagamento` que recebe sucesso e erro.

```javascript
// Solução
function processarPagamento(valor, sucesso, erro) {
    if (valor > 0) {
        sucesso(`Pagamento de R$ ${valor} aprovado!`);
    } else {
        erro('Valor inválido');
    }
}

processarPagamento(
    100,
    (msg) => console.log('✓', msg),
    (e) => console.log('✗', e)
);
```

🚀 **Desafio extra:** Simule pedido: buscar cliente → validar → pagar → confirmar.

---

## 📌 IIFE (Immediately Invoked Function Expression)

### 🧠 Conceito
IIFE é uma função que se **auto-executa** no momento da definição. Cria escopo privado que não polui o global.

### 💻 Código explicado

```javascript
// IIFE - auto-executa
(function() {
    const nome = 'Ana'; // privado
    console.log('Executa imediatamente:', nome);
})();

// COM PARÂMETROS
(function(idade, peso, altura) {
    function calcularIMC() {
        return peso / (altura ** 2);
    }
    console.log('IMC:', calcularIMC().toFixed(1));
})(18, 55, 1.83);

// IIFE com arrow
(() => console.log('Arrow IIFE'))();

// MÓDULO IIFE
const MeuModulo = (function() {
    let contador = 0;
    return {
        increment: () => contador++,
        get: () => contador
    };
})();

MeuModulo.increment();
console.log(MeuModulo.get()); // 1
```

### 🌍 Exemplo prático real

```javascript
const contadorGlobal = (function() {
    let cliques = 0;
    document.addEventListener('click', () => {
        cliques++;
        console.log(`Total: ${cliques}`);
    });
    return {
        reset: () => { cliques = 0; },
        getCliques: () => cliques
    };
})();
```

### ⚠️ Erros comuns
- Esquecer parênteses externos `()` que invocam
- Esquecer `;` depois da IIFE

### 🏋️ Exercício + 💡 Solução
IIFE com autenticação simples.

```javascript
// Solução
const Auth = (function() {
    let logado = false;
    return {
        login(u, s) {
            if (u === 'admin' && s === '123') {
                logado = true;
                return 'Logado!';
            }
            return 'Inválido';
        },
        logout: () => { logado = false; },
        status: () => logado ? 'online' : 'offline'
    };
})();
```

🚀 **Desafio extra:** Transforme calculadora em IIFE com métodos públicos.

---

## 📌 Factory Functions e Getters/Setters

### 🧠 Conceito
Factory é uma "fábrica" que produz objetos. `get` é um "olheiro" que calcula ao ler. `set` é um "porteiro" que filtra ao escrever.

### 💻 Código explicado

```javascript
// FACTORY FUNCTION
function criaPessoa(nome, sobrenome, altura, peso) {
    return {
        nome,
        sobrenome,
        altura,
        peso,

        // GETTER
        get nomeCompleto() {
            return `${this.nome} ${this.sobrenome}`;
        },

        // SETTER
        set nomeCompleto(valor) {
            valor = valor.split(' ');
            this.nome = valor.shift();
            this.sobrenome = valor.join(' ');
        },

        // GETTER para IMC
        get imc() {
            return (this.peso / this.altura ** 2).toFixed(1);
        }
    };
}

const p1 = criaPessoa('Ariel', 'Rosas', 1.80, 75);

console.log(p1.nomeCompleto); // 'Ariel Rosas' (sem parênteses!)
p1.nomeCompleto = 'Maria Silva';
console.log(p1.nome); // 'Maria'
console.log(p1.imc); // '23.1'
```

### 🌍 Exemplo prático real

```javascript
function criarContaBancaria(numero, titular, saldoInicial = 0) {
    let _saldo = saldoInicial;

    return {
        numero,
        titular,

        get saldo() {
            return `R$ ${_saldo.toFixed(2)}`;
        },

        depositar(valor) {
            if (valor > 0) _saldo += valor;
        },

        sacar(valor) {
            if (valor <= _saldo) _saldo -= valor;
        }
    };
}

const conta = criarContaBancaria('12345', 'João', 1000);
conta.depositar(500);
console.log(conta.saldo); // 'R$ 1500.00'
```

### ⚠️ Erros comuns
- Esquecer `return` no objeto
- Esquecer `()` ao chamar getter (não precisa!)
- Criar getter/setter para tudo

### 🏋️ Exercício + 💡 Solução
Factory `criarLivro` com getter `resumo`.

```javascript
// Solução
function criarLivro(titulo, autor, paginas) {
    return {
        titulo, autor, _paginas: paginas,
        get resumo() {
            return `${this.titulo} por ${this.autor}`;
        }
    };
}

const livro = criarLivro('1984', 'Orwell', 328);
console.log(livro.resumo); // '1984 por Orwell'
```

🚀 **Desafio extra:** Sistema de personagens RPG com HP, MP, nível.

---

## 📌 Constructor Functions

### 🧠 Conceito
Constructor é o "molde" de objetos. Usa `new` para criar instâncias. Métodos no `prototype` são compartilhados entre todas.

### 💻 Código explicado

```javascript
// CONSTRUCTOR (letra maiúscula)
function Pessoa(nome, sobrenome) {
    this.nome = nome;
    this.sobrenome = sobrenome;

    const id = 12345; // privado
    this.fala = () => {
        console.log(`${this.nome} está falando`);
    };
}

const p1 = new Pessoa('Ana', 'Silva');
const p2 = new Pessoa('Bob', 'Costa');

// PROTOTYPE (compartilhado)
Pessoa.prototype.andar = function() {
    return `${this.nome} andou`;
};

console.log(p1.andar()); // 'Ana andou'
console.log(p2.andar()); // 'Bob andou'
```

### 🌍 Exemplo prático real

```javascript
function Carro(marca, modelo, ano, preco) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
    let _preco = preco;

    Object.defineProperty(this, 'preco', {
        get: () => _preco,
        set: (v) => { if (v > 0) _preco = v; }
    });

    this.info = () =>
        `${this.marca} ${this.modelo} (${this.ano}) - R$ ${this.preco}`;
}

const uno = new Carro('Fiat', 'Uno', 2020, 45000);
console.log(uno.info());
```

### ⚠️ Erros comuns
- Esquecer `new` ao criar instância
- Colocar métodos diretamente no `this`
- Colocar `return` dentro de constructor

### 🏋️ Exercício + 💡 Solução
Constructor `Retangulo` com método `area()` no prototype.

```javascript
// Solução
function Retangulo(largura, altura) {
    this.largura = largura;
    this.altura = altura;
}

Retangulo.prototype.area = function() {
    return this.largura * this.altura;
};

const r = new Retangulo(5, 3);
console.log(r.area()); // 15
```

🚀 **Desafio extra:** Hierarquia Veiculo → Carro → CarroEsportivo.

---

## 📌 Função Recursiva

### 🧠 Conceito
Recursão é quando uma função se chama **a si mesma**. É como dois espelhos frente a frente. Precisa de um **caso base** para parar.

### 💻 Código explicado

```javascript
// RECURSÃO SIMPLES
function recursiva(contador, max) {
    console.log(contador);
    if (contador >= max) return; // CASO BASE
    recursiva(contador + 1, max);
}
recursiva(1, 5); // 1, 2, 3, 4, 5

// CONTAGEM REGRESSIVA
function countdown(n) {
    if (n <= 0) { console.log('Fim!'); return; }
    console.log(n);
    countdown(n - 1);
}

// FIBONACCI
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
fibonacci(10); // 55

// FATORIAL
function fatorial(n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}
fatorial(5); // 120
```

### 🌍 Exemplo prático real

```javascript
// Somar array recursivamente
const somaArray = (arr, i = 0) => {
    if (i >= arr.length) return 0;
    return arr[i] + somaArray(arr, i + 1);
};
somaArray([1, 2, 3, 4]); // 10
```

### ⚠️ Erros comuns
- Esquecer caso base → loop infinito (stack overflow)
- Recursão lenta para casos grandes

### 🏋️ Exercício + 💡 Solução
Verifique se número é primo recursivamente.

```javascript
// Solução
function ehPrimo(n, divisor = 2) {
    if (n < 2) return false;
    if (divisor * divisor > n) return true;
    if (n % divisor === 0) return false;
    return ehPrimo(n, divisor + 1);
}

console.log(ehPrimo(17)); // true
console.log(ehPrimo(15)); // false
```

🚀 **Desafio extra:** Busca binária recursiva.

---

## 📌 Generators (Funções Geradoras)

### 🧠 Conceito
Generator é uma função que pode **pausar** no meio e continuar depois. Cada `yield` é um ponto de parada. É como um playlist que você pode pausar.

### 💻 Código explicado

```javascript
// GENERATOR BÁSICO
function* geradora1() {
    yield 'Valor 1';  // pausa aqui
    yield 'Valor 2';  // pausa aqui
    yield 'Valor 3';
}

const g1 = geradora1();
console.log(g1.next().value); // 'Valor 1'
console.log(g1.next().value); // 'Valor 2'
console.log(g1.next().done);  // true (terminou)

// ITERAR COM for...of
for (const valor of geradora1()) {
    console.log(valor);
}

// GENERATOR INFINITO
function* geradoraInfinita() {
    let i = 0;
    while (true) {
        yield i++;
    }
}

// YIELD* DELEGA
function* geradora3() {
    yield 'A';
    yield 'B';
}
function* geradora4() {
    yield* geradora3();
    yield 'C';
}

// GENERATOR RETORNA FUNÇÃO
function* geradora5() {
    yield () => console.log('Do yield');
    return () => console.log('Do return'); // após return
}
```

### 🌍 Exemplo prático real

```javascript
// Gerador de IDs únicos
function* geradorId() {
    let id = 1;
    while (true) {
        yield id++;
    }
}

const ids = geradorId();
console.log(ids.next().value); // 1
console.log(ids.next().value); // 2
console.log(ids.next().value); // 3

// Paginação
function* paginar(dados, tamanhoPagina = 10) {
    let pagina = 0;
    while (pagina * tamanhoPagina < dados.length) {
        yield dados.slice(pagina * tamanhoPagina, (pagina + 1) * tamanhoPagina);
        pagina++;
    }
}
```

### ⚠️ Erros comuns
- Esquecer `*` depois de `function`
- Confundir `return` com `yield` (return termina)

### 🏋️ Exercício + 💡 Solução
Generator que yield números pares até máximo.

```javascript
// Solução
function* pares(max) {
    let n = 0;
    while (n <= max) {
        yield n;
        n += 2;
    }
}
for (const p of pares(10)) console.log(p); // 0, 2, 4, 6, 8, 10
```

🚀 **Desafio extra:** Generator que itera array infinitamente.
