// let numero = Number(prompt("Digite um Número"));
// document.body.innerHTML += `<h1>Seu Número é ${numero}</h1>`;
// document.body.innerHTML += `Raiz quadrada de ${numero} é ${Math.pow(numero, 0.5)} </br>`;
// document.body.innerHTML += `${numero} é inteiro: ${Number.isInteger(numero)} </br>`;
// document.body.innerHTML += `${numero} é NaN? ${Number.isNaN(numero)} </br>`
// document.body.innerHTML += `Arredondando para baixo: ${Math.floor(numero)} </br>`
// document.body.innerHTML += `Arredondando para cima ${Math.ceil(numero)} </br>`
// document.body.innerHTML += `Com duas Casas decimais: ${numero.toFixed(2)}`
const numero = Number(prompt('digite um numero'))
const numeroTitulo = document.getElementById('numero-titulo')
const conteudo = document.getElementById('conteudo')

numeroTitulo.innerHTML = numero
// let raizQuadrada = Math.sqrt(numero)
// conteudo.innerHTML = `<p> Raiz quadrada de ${numero} é ${raizQuadrada.toFixed(2)}</p>`
conteudo.innerHTML = `<p> Raiz quadrada de ${numero} é ${Math.pow(numero, 0.5).toFixed(2)}</p>
<p>${numero} é inteiro: ${Number.isInteger(numero)}</p>
<p>${numero} é NaN? ${Number.isNaN(numero)}</p>
<p>Arredondando para baixo: ${Math.floor(numero)}</p>
<p>Arredondando para cima ${Math.ceil(numero)}</p>
<p>Com duas Casas decimais: ${numero.toFixed(2)}</p>
`