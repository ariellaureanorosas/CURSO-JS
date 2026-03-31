//return
//Retorna um valor
//Termina uma Função

function soma(a, b) {
  return a + b;
}

//console.log(soma(5,2));

function criaPessoa(nome, sobrenome) {
  return {nome, sobrenome};
}

// console.log(criaPessoa('Ariel', 'Rosas'))
// console.log(typeof(criaPessoa()));

function falaFrase(comeco) {
    function falaResto(resto) {
        return comeco + ' ' + resto
    }

    return falaResto
}

const olaMundo = falaFrase('olá')
console.log(olaMundo('Mundo!'))