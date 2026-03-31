// try {
//     console.log(naoExisto);
// } catch (error) {
//     console.log('naoExisto não existe');
//     console.log(error)
// }

function soma (x,y) {
    if ( typeof x !== 'number' || typeof y !== 'number') {
        throw new ReferenceError("os numeros x e y precisam ser numeros");
    }
    return x + y
}

try { // try -> tenta
    console.log(soma(10, 5));
    console.log(soma('10', 5));
} catch (error) { // catch -> pega o erro
    console.log(error); 
}

