//Função recursiva -> função que se chama de volta
function recursiva(contador, numeroMaximo) {
    console.log(contador)
    if (contador >= numeroMaximo) return
    contador++
    recursiva(contador, numeroMaximo)// Aqui ela é chamada de volta
}

recursiva(1, 20)