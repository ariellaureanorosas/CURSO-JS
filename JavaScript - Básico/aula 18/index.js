function enviar() {
  const form = document.querySelector(".form");
  //   form.onsubmit = function (evento) { | \
  //     evento.preventDefault()           |  \
  //     alert(1);                         |   \ -> forma mais básica de fazer
  //     console.log('foi Enviado!')       |  /
  //   };                                  | /
  const pessoas = [];
  const resultado = document.querySelector('.resultado');

  function receberEventoForm(evento) {
    evento.preventDefault();
    const nome = form.querySelector(".nome");
    const sobrenome = form.querySelector(".sobrenome");
    const peso = form.querySelector(".peso");
    const altura = form.querySelector(".altura");
    pessoas.push({
        nome:nome.value, 
        sobrenome:sobrenome.value, 
        peso:peso.value, 
        altura:altura.value});
    console.log(pessoas);
    resultado.innerHTML += `<h1>nome: ${nome.value} ${sobrenome.value}, peso: ${peso.value}, altura: ${altura.value}</h1>`
  }

  form.addEventListener("submit", receberEventoForm);
}
enviar();
