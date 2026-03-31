const nomes = ['João', 'Maria', 'Pedro', 'Ana', 'Carlos'];
//nomes.push('Ariel') //-> adiciona no final da lista
//nomes[nomes.length] = 'Ariel' -> adiciona no final da lista
//nomes.unshift('Ariel') -> adiciona no inicio da lista

//nomes[0] = 'Adail' -> altera o elemento segundo o indice selecionado

//nomes.pop() //-> remove o ultimo indice
//const removido = nomes.pop() -> consigo também armazenar dentro de uma variável

//nomes.unshift() -> remove do começo
//const removido = nomes.unshift() -> consigo também armazenar dentro de uma variável

//delete nomes[3] //-> deleta o indice selecionado sem alterar a ordem dos indices

// const fatiados = nomes.slice(0 , 3) //-> fatia a lista
// const fatiados2 = nomes.slice(0 , -3) //-> fatia a lista de forma inversa (comecando do final)
// console.log(fatiados2)

console.log(nomes)
console.log(nomes instanceof Array) //-> Verifica se é uma array