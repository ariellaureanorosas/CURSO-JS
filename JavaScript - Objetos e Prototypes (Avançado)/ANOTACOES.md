# 📘 JavaScript - Objetos e Prototypes (Avançado)

## 📚 Tópicos deste módulo
- Prototype Chain
- Object.create e setPrototypeOf
- Object.keys, values, entries
- Object.defineProperty
- Getters e Setters
- Herança com Constructor e Prototype
- Object.freeze, seal e assign
- validação com getters/setters

---

## 📌 Prototype Chain

### 🧠 Conceito
Todo objeto em JS tem um "pai" (prototype). Quando procura um método, o JS sobe na cadeia até encontrar ou chegar ao topo (`Object.prototype`).

### 💻 Código explicado

```javascript
const pessoa = {
    nome: 'Ariel',
    sobrenome: 'Rosas'
};

// Prototype chain - todo objeto vem de Object.prototype
console.log(pessoa.__proto__ === Object.prototype); // true

// Object.keys - lista chaves
console.log(Object.keys(pessoa)); // ['nome', 'sobrenome']

// Object.values - lista valores
console.log(Object.values(pessoa)); // ['Ariel', 'Rosas']

// Object.entries - lista [chave, valor]
console.log(Object.entries(pessoa)); // [['nome','Ariel'], ['sobrenome','Rosas']]

// hasOwnProperty - verifica se é do próprio objeto
console.log(pessoa.hasOwnProperty('nome')); // true
console.log(pessoa.hasOwnProperty('toString')); // false (herdado)
```

### 🌍 Exemplo prático real

```javascript
const pessoa = {
    nome: 'Ana',
    getNomeCompleto() {
        return this.nome + ' Silva';
    }
};

// Quando chama getNomeCompleto, o JS procura:
// 1. No objeto pessoa
// 2. No prototype de pessoa (Object.prototype)
// Encontrou no objeto, executa!
console.log(pessoa.getNomeCompleto()); // 'Ana Silva'
```

### ⚠️ Erros comuns
- Esquecer que `Object.keys` só mostra propriedades **enumeráveis**
- Não entender a cadeia de busca

### 🏋️ Exercício + 💡 Solução
Liste chaves e valores de um objeto.

```javascript
// Solução
const endereco = { rua: 'Av. Brasil', numero: 500, cidade: 'SP' };

console.log(Object.keys(endereco));   // ['rua', 'numero', 'cidade']
console.log(Object.values(endereco)); // ['Av. Brasil', 500, 'SP']

for (const [chave, valor] of Object.entries(endereco)) {
    console.log(`${chave}: ${valor}`);
}
```

🚀 **Desafio extra:** Verifique se uma chave existe no objeto ou no prototype.

---

## 📌 Object.create e setPrototypeOf

### 🧠 Conceito
`Object.create()` cria um objeto com um prototype específico definido. `setPrototypeOf()` muda o prototype de um objeto existente.

### 💻 Código explicado

```javascript
// Object.create - cria objeto com prototype definido
const objA = { chaveA: 'A' };
const objB = Object.create(objA); // objB tem objA como prototype
objB.chaveB = 'B';

console.log(objB.chaveA); // 'A' (herdou!)
console.log(Object.getPrototypeOf(objB)); // { chaveA: 'A' }

// setPrototypeOf - muda prototype de objeto existente
const objC = { chaveC: 'C' };
Object.setPrototypeOf(objC, objA); // agora objC herda de objA
console.log(objC.chaveA); // 'A' (herdou!)

// Exemplo com métodos
const pluginDesconto = {
    aplicarDesconto(valor, pct) {
        return valor - valor * (pct / 100);
    }
};

const produto1 = Object.create(pluginDesconto);
produto1.nome = 'Camiseta';
produto1.preco = 100;

console.log(produto1.aplicarDesconto(100, 20)); // 80
```

### 🌍 Exemplo prático real

```javascript
// Mixin de funcionalidades
const comportamentoVoador = {
    voar() {
        return `${this.nome} está voando!`;
    }
};

const pássaro = Object.create(comportamentoVoador);
pássaro.nome = 'Pardal';
console.log(pássaro.voar()); // 'Pardal está voando!'
```

### ⚠️ Erros comuns
- Confundir `Object.create` com atribuição normal
- setPrototypeOf é lento (use Object.create no creation)

### 🏋️ Exercício + 💡 Solução
Crie objeto que herda métodos de outro.

```javascript
// Solução
const mae = {
    saudar() { return 'Olá, filho!'; }
};

const filho = Object.create(mae);
filho.nome = 'Pedro';
console.log(filho.saudar()); // 'Olá, filho!'
console.log(filho.__proto__ === mae); // true
```

🚀 **Desafio extra:** Crie cadeia de prototypes (avo → pai → filho).

---

## 📌 Object.defineProperty

### 🧠 Conceito
`defineProperty` permite definir uma propriedade com controle total: se aparece, se pode ser alterada, se pode ser deletada.

### 💻 Código explicado

```javascript
function Produto(nome, preco, estoque) {
    Object.defineProperties(this, {
        nome: {
            value: nome,
            enumerable: true,   // aparece em Object.keys
            writable: false,    // não pode alterar
            configurable: false  // não pode deletar
        },
        preco: {
            value: preco,
            enumerable: true,
            writable: true,
            configurable: false
        },
        estoque: {
            value: estoque,
            enumerable: true,
            writable: false,
            configurable: false
        }
    });
}

const p1 = new Produto('Camiseta', 10, 5);
console.log(Object.keys(p1)); // ['nome', 'preco', 'estoque']
p1.preco = 20; // funciona (writable: true)
p1.nome = 'Calça'; // IGNORADO (writable: false)
```

### 🌍 Exemplo prático real

```javascript
function Usuario(email) {
    this.email = email;

    Object.defineProperty(this, 'senha', {
        value: '',
        writable: false,
        configurable: false,
        enumerable: false // não aparece em Object.keys
    });
}

const u = new Usuario('a@b.com');
console.log(Object.keys(u)); // ['email'] (senha não aparece!)
```

### ⚠️ Erros comuns
- Esquecer de configurar enumerable
- Configurar writable: false e tentar alterar

### 🏋️ Exercício + 💡 Solução
Crie pessoa com nome (não alterável) e idade (alterável).

```javascript
// Solução
function Pessoa(nome, idade) {
    Object.defineProperty(this, 'nome', {
        value: nome,
        writable: false,
        enumerable: true
    });
    Object.defineProperty(this, 'idade', {
        value: idade,
        writable: true,
        enumerable: true
    });
}

const p = new Pessoa('Ana', 25);
p.idade = 26; // OK
p.nome = 'Bob'; // IGNORADO
console.log(p.nome, p.idade); // Ana 26
```

🚀 **Desafio extra:** Crie propriedade "id" que é auto-increment e não enumerável.

---

## 📌 Getters e Setters

### 🧠 Conceito
Getter "lê" e pode calcular/transformar. Setter "escreve" e pode validar/transformar antes de guardar.

### 💻 Código explicado

```javascript
function Produto(nome, preco) {
    this.nome = nome;
    this.preco = preco;

    let _estoque = 0;

    Object.defineProperty(this, 'estoque', {
        enumerable: true,
        configurable: false,

        get: function() {
            return _estoque;
        },
        set: function(valor) {
            if (typeof valor !== 'number') {
                throw new TypeError('Estoque precisa ser número');
            }
            _estoque = valor;
        }
    });
}

const p1 = new Produto('Camiseta', 50);
console.log(p1.estoque);  // 0 (getter)
p1.estoque = 10;          // setter valida e atribui
console.log(p1.estoque); // 10
p1.estoque = 'abc';      // Lança TypeError!
```

### 🌍 Exemplo prático real

```javascript
function Usuario(email, senha) {
    this.email = email;

    let _senha = '';
    Object.defineProperty(this, 'senha', {
        get: () => _senha,
        set: (v) => {
            if (v.length < 8) throw new Error('Mín 8 caracteres');
            if (!/[A-Z]/.test(v)) throw new Error('Precisa maiúscula');
            _senha = v;
        }
    });
    this.senha = senha;
}

const u = new Usuario('a@b.com', 'MinhaSenha123');
console.log(u.senha); // 'MinhaSenha123'
```

### ⚠️ Erros comuns
- Não criar variável "privada" com underscore
- Não configurar enumerable/configurable

### 🏋️ Exercício + 💡 Solução
Crie ContaBancaria com getter saldo e setter depositar.

```javascript
// Solução
function ContaBancaria(titular, saldoInicial) {
    let _saldo = saldoInicial || 0;
    Object.defineProperty(this, 'saldo', {
        get: () => _saldo,
        configurable: false
    });
    Object.defineProperty(this, 'depositar', {
        set: (v) => { if (v > 0) _saldo += v; }
    });
}

const c = new ContaBancaria('João', 100);
c.depositar = 50;
console.log(c.saldo); // 150
```

🚀 **Desafio extra:** Crie getter/setter para temperatura (C/F/K sincronizados).

---

## 📌 Herança com Constructor e Prototype

### 🧠 Conceito
Prototype chain é a "cadeia de herança". Quando um objeto precisa de um método, o JS sobe na cadeia até encontrar ou chegar ao topo.

### 💻 Código explicado

```javascript
// CONSTRUCTOR com prototype
function Produto(nome, preco) {
    this.nome = nome;
    this.preco = preco;
}

Produto.prototype.aumento = function(pct) {
    this.preco += this.preco * (pct / 100);
};

const p1 = new Produto('Camiseta', 100);
p1.aumento(10); // R$ 110

// HERANÇA: Camiseta -> Produto
function Camiseta(nome, preco, cor) {
    Produto.call(this, nome, preco); // chama construtor pai
    this.cor = cor;
}

// Define herança de prototype
Camiseta.prototype = Object.create(Produto.prototype);
Camiseta.prototype.constructor = Camiseta; // reestabelece

const camiseta = new Camiseta('Regata', 80, 'Azul');
console.log(camiseta.aumento(50)); // funciona! herdou
```

### 🌍 Exemplo prático real

```javascript
// Veículos
function Veiculo(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
}

Veiculo.prototype.ligar = function() {
    return `${this.marca} ligado!`;
};

function Carro(marca, modelo, portas) {
    Veiculo.call(this, marca, modelo);
    this.portas = portas;
}

Carro.prototype = Object.create(Veiculo.prototype);
Carro.prototype.constructor = Carro;
Carro.prototype.dirigir = function() {
    return 'Vrum vrum!';
};

const civic = new Carro('Honda', 'Civic', 4);
console.log(civic.ligar());   // herdado
console.log(civic.dirigir()); // próprio
```

### ⚠️ Erros comuns
- Esquecer de reestabelecer `constructor`
- Esquecer `Produto.call(this, ...)`
- Usar `Camiseta.prototype = Produto.prototype`

### 🏋️ Exercício + 💡 Solução
Crie Animal com falar() e Cachorro que herda.

```javascript
// Solução
function Animal(nome) { this.nome = nome; }
Animal.prototype.falar = function() { return 'Som!'; };

function Cachorro(nome) { Animal.call(this, nome); }
Cachorro.prototype = Object.create(Animal.prototype);
Cachorro.prototype.constructor = Cachorro;
Cachorro.prototype.falar = () => 'Au au!';

const dog = new Cachorro('Rex');
console.log(dog.falar()); // 'Au au!'
```

🚀 **Desafio extra:** Crie loja com Produto → Eletronico e Produto → Livro.

---

## 📌 Object.freeze, seal e assign

### 🧠 Conceito
`freeze` impede tudo. `seal` impede adicionar/remover mas permite modificar. `assign` copia propriedades.

### 💻 Código explicado

```javascript
// FREEZE - não pode alterar, adicionar ou remover
const frozen = { a: 1 };
Object.freeze(frozen);
frozen.a = 2; // Ignorado em strict mode
console.log(frozen.a); // 1

// SEAL - pode modificar, não pode adicionar/remover
const sealed = { a: 1 };
Object.seal(sealed);
sealed.a = 2; // OK
delete sealed.a; // Ignorado
console.log(sealed); // { a: 2 }

// ASSIGN - copiar objetos
const origem = { a: 1, b: 2 };
const destino = Object.assign({}, origem, { c: 3 });
// { a: 1, b: 2, c: 3 }

// SPREAD para copiar
const copia = { ...origem, c: 3 };

// PROBLEMA: freeze é rasa
const obj = { a: 1, interno: { b: 2 } };
Object.freeze(obj);
obj.interno.b = 99; // ISSO AINDA FUNCIONA!
```

### 🌍 Exemplo prático real

```javascript
// Configurações da aplicação (não podem mudar)
const config = Object.freeze({
    debug: true,
    versao: 1,
    apiUrl: 'https://api.exemplo.com'
});

// Copiar e modificar
const configDev = Object.assign({}, config, { debug: false });
console.log(config.debug); // true (original intacto)
console.log(configDev.debug); // false
```

### ⚠️ Erros comuns
- Freeze é rasa (objetos internos ainda podem mudar)
- `seal` permite modificar propriedades existentes

### 🏋️ Exercício + 💡 Solução
Congele config e crie versão editável.

```javascript
// Solução
const config = Object.freeze({ ambiente: 'produção', porta: 3000 });
const dev = Object.assign({}, config, { ambiente: 'desenvolvimento' });
console.log(config.ambiente); // 'produção'
console.log(dev.ambiente);    // 'desenvolvimento'
```

🚀 **Desafio extra:** Implemente deep freeze recursivo.

---

## 📌 Validação com Getters/Setters

### 🧠 Conceito
Use setters para validar dados antes de guardar. Se o dado for inválido, lance um erro ou ignore.

### 💻 Código explicado

```javascript
function Pedido(cliente, valorTotal) {
    this.cliente = cliente;
    this.itens = [];

    let _desconto = 0;

    Object.defineProperty(this, 'desconto', {
        get: () => _desconto,
        set: (v) => {
            if (typeof v !== 'number') {
                throw new TypeError('Desconto precisa ser número');
            }
            if (v < 0 || v > 50) {
                throw new RangeError('Desconto entre 0 e 50%');
            }
            _desconto = v;
        }
    });

    Object.defineProperty(this, 'valorFinal', {
        get: () => {
            return this.valorTotal * (1 - _desconto / 100);
        }
    });
}

const p = new Pedido('Maria', 100);
console.log(p.desconto); // 0
p.desconto = 10;
console.log(p.valorFinal); // 90
p.desconto = 60; // Lança RangeError!
```

### 🌍 Exemplo prático real

```javascript
function FormField(nome, tipo) {
    this.nome = nome;
    this.tipo = tipo;
    this._valor = '';

    Object.defineProperty(this, 'valor', {
        get: () => this._valor,
        set: (v) => {
            if (this.tipo === 'email' && !v.includes('@')) {
                throw new Error('Email inválido');
            }
            if (this.tipo === 'numero' && isNaN(v)) {
                throw new Error('Deve ser número');
            }
            this._valor = v;
        }
    });
}

const campo = new FormField('email', 'email');
campo.valor = 'user@email.com'; // OK
campo.valor = 'emailerrado'; // Lança erro!
```

### ⚠️ Erros comuns
- Não validar no setter
- Não lançar erros para dados inválidos
- Esquecer de guardar em variável privada

### 🏋️ Exercício + 💡 Solução
Valide que senha tem mínimo 8 caracteres.

```javascript
// Solução
function Usuario(nome, senha) {
    this.nome = nome;
    let _senha = '';
    
    Object.defineProperty(this, 'senha', {
        get: () => _senha,
        set: (v) => {
            if (typeof v !== 'string' || v.length < 8) {
                throw new Error('Senha mínimo 8 caracteres');
            }
            _senha = v;
        }
    });
    this.senha = senha;
}

const u = new Usuario('Ana', 'minhasenha123');
console.log(u.senha); // 'minhasenha123'
```

🚀 **Desafio extra:** Valide CPF formatado (000.000.000-00).
