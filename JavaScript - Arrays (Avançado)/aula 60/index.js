const nomes = ['Maria', 'João', 'Eduardo', 'Gabriel', 'Julia']

//nomes.splice(Indice, delete, element1, element2, element3)
//pop -> remove o ultimo elemento
//Shift -> remove o primeiro ultimo
//Unshift -> 
const removidos = nomes.splice(3, 2, 'Luiz', 'Otávio')
console.log(nomes, removidos)
//console.log(Number.MAX_VALUE); -> Maior numero possivel
