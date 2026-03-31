const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// Continue -> continua para proxima iteração
//Break -> Sai do Laço
for (let index of numeros) {
    if (index === 2) {
        console.log('pulei o número 2');
        continue;
    }

    if (index === 5) {
        console.log('7 encontrado, saindo...');
        break;
    }
}