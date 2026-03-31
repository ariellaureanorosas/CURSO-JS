//Closures lembra das variáveis mesmo depois das funções externas terem terminadas
function retornaFuncao(nome) {
    return function () {
        return nome
    }
}

const funcao = retornaFuncao('Ariel')
const funcao2 = retornaFuncao('Rosas')

console.log(funcao(), funcao2());
