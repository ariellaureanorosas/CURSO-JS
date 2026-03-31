const container = document.querySelector('.container')
const div = document.createElement('div')
const elementos = [
    {tag: 'p', texto: 'Frase 1'},
    {tag: 'div', texto: 'Frase 2'},
    {tag: 'footer', texto: 'Frase 3'},
    {tag: 'section', texto: 'Frase 4'},
]

for(let index = 0; index < elementos.length; index++){
    const {tag, texto} = elementos[index]
    const tagCriada = document.createElement(tag)
    const textoCriado = document.createTextNode(texto)
    div.appendChild(tagCriada)
    tagCriada.appendChild(textoCriado)
}

container.appendChild(div)