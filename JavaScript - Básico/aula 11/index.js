//             01234567
let strings = "O rato roeu a roupa do rei de roma.";

// console.log(strings.charAt(5)) -> seleciona a letra que está no indice indicado que no caso do exemplo é o 6 que é o 'x'
//console.log(strings.concat(" em um lindo dia.")); -> contacatena as strings (mesma função do +)
//console.log(strings + ' um lindo dia.') -> concatena
//console.log(`${strings} em um lindo dia.`) -> concatena

//console.log(strings.indexOf('t' 2)); // Acha o indice da palavra ou string especifica, e o parametro depois da virgula significa a partir de qual posição o buscador deve procurar que no caso do exemplo é depois do indice 2
//console.log(strings.lastIndexOf('t', 2)) // a mesma coisa do exemplo de cima porem ele começa a procurar de trás pra frente

//console.log(strings.replace('Um', 'Outra')) // -> ele Substitui o que está antes da virgula para o que está depois da virgula

// console.log(strings.length) // -> Mostra a quantidade de indices

// console.log(strings.slice(3, 8)) // -> Mostra o conteudo dos indices a partir de um intervalo
// console.log(strings.slice(-2)); // -> pega o tamanho total e subtrai o valor que está dentro do parentes. Ex o texto tem 10 indices, e no parenteses tá menos dois no parentes. Então ele pega a partir do indice 8 para mostrar.
//console.log(strings.substring(strings.length - 2, strings.length - 1)) //-> serve para a mesma coisa dos exemplos anteriores.

//console.log(strings.split(' ', 2)) // -> monta uma array com os parametros que eu pedi, no caso ele vai separar os indices pelo espaço e edpois da virgula mostra o limite

// console.log(strings.toLocaleUpperCase()) // -> tranforma para maiuscula
// console.log(strings.toLocaleLowerCase()) // -> tranforma para minuscula