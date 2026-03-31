//Factory Function -> (Função Fábrica)
//Constructor function -> (Função Contrutora)
function criaPessoa(nome, sobrenome, a, p) {
  return {
    nome,
    sobrenome,
    // Getter
    get nomeCompleto() {
      return `${this.nome} ${this.sobrenome}`;
    },
    // Setter
    set nomeCompleto(valor){
        valor = valor.split(' ')
        this.nome = valor.shift()
        this.sobrenome = valor.join(' ')
    },
    altura: a,
    peso: p,
    // Getter
    get imc() {
      return (this.peso / this.altura ** 2).toFixed(1);
    },
  };
}

const p1 = criaPessoa("Ariel", "Rosas", 1.8, 55);
p1.nomeCompleto = 'Ariel Laureano Rosas' // Setter
console.log(p1.nomeCompleto); // Getter
console.log(p1.imc);
