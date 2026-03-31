const form = document.querySelector('#formulario')

form.addEventListener('submit', function (evento) {
    evento.preventDefault()
    const peso = Number(form.querySelector('#peso').value)
    const altura = Number(form.querySelector('#altura').value)
    const resultado = peso / Math.pow(altura, 2)
    setResultado(resultado)
})

function setResultado(imcCalculado) {
    const resultado = document.querySelector('#resultado')
    let imcFinalizado;
    
    if (imcCalculado <= 0) {
        imcFinalizado = 'Defina os valores corretos'
    } else if (imcCalculado < 18.5) {
        imcFinalizado = 'Muito Magro'
    } else if (imcCalculado >= 18.5 && imcCalculado <= 24.9) {
        imcFinalizado = 'Normal'
    } else if (imcCalculado >= 25 && imcCalculado <= 29.9) {
        imcFinalizado = 'Sobrepeso'
    }  else if (imcCalculado >= 30 && imcCalculado <= 34.9) {
        imcFinalizado = 'Obeso grau I'
    } else if (imcCalculado >= 35 && imcCalculado <= 39.9) {
        imcFinalizado = 'Obeso grau II'
    } else if (imcCalculado >= 40) {
        imcFinalizado = 'Obeso grau III ou Mórbido'
    } else{
        imcFinalizado = 'Defina os valores corretos'
    }
    resultado.innerHTML = `<p>IMC: ${imcCalculado.toFixed(1)} - ${imcFinalizado}</p>`
}