function mostrarHora() {
    let data = new Date()
    return data.toLocaleTimeString('pt-BR', {
        hour12: false
    })
}

// function funcaoDoInterval() {
//    console.log(mostrarHora()); 
// }

const timer = setInterval(() => {console.log(mostrarHora())}, 1000) // a cada 1 segundo ele mostra a hora
setTimeout(()=> {clearInterval(timer)}, 4000) // pausa o intervalo depois de 4 segundos no caso está em ms
setTimeout(() =>{console.log('Olá mundo')}, 4500) // mostra o 'olá mundo depois de 4.5 segundos do inicio