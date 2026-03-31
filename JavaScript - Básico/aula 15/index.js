//MODO BÁSICO DE CRIAR FUNÇÕES
function saudacao(nome) {
    // console.log(`Bom dia ${nome}`)
    return `Bom dia ${nome}` //-> retorna um valor
}

const variavel = saudacao('Ariel')
//console.log(variavel)

function soma(numero1 = 1, numero2 = 1) { // -> se por acaso o eu nçao enviar um argumento, ele preenche com o valor que eu defini no parametro
    const resultado = numero1 + numero2
    return resultado
}

//console.log(soma(10,35))

//****************************************************************/

//FUNÇÃO ANÔNIMA
const raiz = function (numero) {
    return Math.sqrt(numero)
}; // -> PRECISA DO PONTO E VIRGULA NO FINAL

//console.log(raiz(9))

//****************************************************************/

//ARROW FUNCTION

const raizQuadrada = (numero) => {
    return Math.sqrt(numero)
}
//MODO SIMPLIFICADO -> const raizQuadrada = numero => Math.sqrt(numero)

console.log(raizQuadrada(25))