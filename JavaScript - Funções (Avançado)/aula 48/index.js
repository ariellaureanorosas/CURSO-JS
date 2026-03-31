//arguments sustensta todos os argumentos enviados na hora da declaração
// function funcao() {
//     let total = 0
//     for (let numero of arguments){
//         total += numero
//     }

//     console.log(total)
// }

// funcao(1,2,3,5,6,7,8,9,10)

// function funcao(a, b = 2 , c = 4) { // Adiciona um valor padrão
//     console.log(a + b + c)
// }

// funcao(2, undefined, 20) // esse undefined faz com que retorne o valor padrão no declarado no parametro

// function funcao({ nome, sobrenome, idade }) {
//   console.log(nome, sobrenome, idade);
// }
// funcao({ nome: "Ariel", sobrenome: "Laureano", idade: 18 });

function funcao([valor1, valor2, valor3]) {
  console.log(valor1, valor2, valor3);
}
//funcao(['Ariel', 'Laureano', 18]);

function conta(operador, acumulador, ...numeros) {
    for (const numero of numeros) {
        if (operador === '+') acumulador += numero
        if (operador === '-') acumulador -= numero
        if (operador === '*') acumulador *= numero 
        if (operador === '/') acumulador /= numero
    }
    console.log(acumulador)
}

//conta('+', 1,2,3,4,5)

const conta2 = (...argumentos) => console.log(argumentos)
conta2('+', 1,2,3,4,5)
