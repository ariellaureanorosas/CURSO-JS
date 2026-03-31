//Declaração de função (Function Hoisting) -> que seria elevar a função
//First-Class objects (Objetos de primeira classe)

// falaOi();
function falaOi(params) {
  console.log("oi");
}

// Function expression
const souUmDado = function () {
  console.log("Sou um dado");
};

// souUmDado();

function executaFuncao(funcao) {
  console.log('vou Executar sua função abaixo');
  
    funcao();
}
executaFuncao(souUmDado);

//Arrow Functions
const funcaoArrow = () => {
    console.log('Sou uma função')
}

funcaoArrow()

//Dentro de um objeto
const obj = {
    falar() {
        console.log('oi')
    }
}

obj.falar()