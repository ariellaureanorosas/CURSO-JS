//Immediately Invoked Function Expression -> Expressão de Função Imediatamente Invocada em português
(function(idade, peso, altura){
    const sobrenome = 'Miranda';
    function criaNome(nome) {
        return nome + ' ' + sobrenome
    }

    function falaNome(){
        console.log(criaNome('Ariel'))
    }

    falaNome()
    console.log(idade, peso, altura)
})(18, 55, 1.83)