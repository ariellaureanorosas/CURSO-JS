//If pode ser executado sozinho
//else precisa sempre de um if antes
// pode ter vários else if's na condição
//só pode ter um else na condição
//podemos utilizar condições sem else if, apenas utilizando if e else

// const hora = 50

// if (hora >= 0 && hora <= 11) {
//     console.log('bom dia')
// } else if (hora >= 12 && hora <=17) {
//     console.log('Boa tarde')
// } else if (hora >= 18 && hora <= 23) {
//     console.log('Boa noite')
// } else {
//     console.log('olá')
// }

const grana = 5

if (typeof grana !== 'number') {
    console.log('não é dinheiro')
} else if (grana >= 10) {
    console.log('pode sair')
} else {
    console.log('fica em casa')
}