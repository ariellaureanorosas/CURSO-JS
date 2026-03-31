function relogio() {
  function criaHoraDosSegundos(segundos) {
    const data = new Date(segundos * 1000);
    return data.toLocaleTimeString("pt-BR", {
      hour12: false,
      timeZone: "UTC",
    });
  }

  const relogio = document.querySelector(".timer");
  let segundos = 0;
  let timer;

  function iniciaRelogio() {
    timer = setInterval(() => {
      segundos++;
      relogio.innerHTML = criaHoraDosSegundos(segundos);
    }, 1000);
  }

  document.addEventListener("click", (evento) => {
    const elemento = evento.target;
    if (elemento.classList.contains("iniciar")) {
      clearInterval(timer);
      relogio.classList.remove("pausado");
      iniciaRelogio();
    }

    if (elemento.classList.contains("pausar")) {
      clearInterval(timer);
      relogio.classList.add("pausado");
    }

    if (elemento.classList.contains("zerar")) {
      clearInterval(timer);
      relogio.innerHTML = "00:00:00";
      segundos = 0;
      relogio.classList.remove("pausado");
    }
  });
  // iniciar.addEventListener("click", (evento) => {
  //   clearInterval(timer);
  //   iniciaRelogio();
  // });

  // pausar.addEventListener("click", (evento) => {
  //   clearInterval(timer);
  //   relogio.classList.add("pausado");
  // });

  // zerar.addEventListener("click", (evento) => {
  //   clearInterval(timer);
  //   relogio.innerHTML = "00:00:00";
  //   segundos = 0;
  // });
}
relogio();
