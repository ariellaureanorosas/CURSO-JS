const nome = 'Ariel Rosas'
const nomes = ['Ariel', 'Laureano', 'Rosas']

//FOR CLÁSSICO - GERALMENTE COM ITERÁVEIS (ARRAY OU STRINGS)

// for (let index = 0; index < nome.length; index++) {
//     console.log(nome[index])
// }

//FOR IN - RETORNA O ÍNDICE OU CHAVE (STRING, ARRAY OU OBJETOS)

// for (let index in nome) {
//     console.log(nome[index])
// }

//FOR OF - RETORNA O VALOR EM SI (ITERÁVEIS, ARRAYS OU STRINGS)

// for (let valor of nome){
//     console.log(valor);
    
// }

nomes.forEach((valor, indice, arrayCompleto) => {
    console.log(valor, indice, arrayCompleto)
});