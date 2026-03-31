function CriaCalculadora() {
  this.display = document.querySelector(".display");
  this.btnClear = document.querySelector(".btn-clear");

  this.inicia = function () {
    this.cliqueBotoes();
    this.cliqueTeclado();
  };

  this.realizaConta = () => {
    let conta = this.display.value;

    try {
      conta = eval(conta);

      if (isNaN(conta)) {
        return alert("conta inválida");
      }
      this.display.value = String(conta);
    } catch (error) {
      return alert("conta inválida");
    }
  };

  this.cliqueTeclado = () => {
    this.display.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        evento.preventDefault();
        this.realizaConta();
      }

      if (evento.key === "Escape") {
        evento.preventDefault();
        this.clearDisplay();
      }

      if (evento.key === "Backspace") {
        return;
      }

      const teclasPermitidas = "1234567890-+/().*";
      if (teclasPermitidas.includes(evento.key)) {
        return;
      }

      evento.preventDefault();
    });
  };

  this.cliqueBotoes = () => {
    document.addEventListener("click", (event) => {
      const element = event.target;
      if (element.classList.contains("btn-num")) {
        this.btnParaDisplay(element.innerText);
      }
      if (element.classList.contains("btn-clear")) {
        this.clearDisplay();
      }

      if (element.classList.contains("btn-del")) {
        this.apagaUm();
      }

      if (element.classList.contains("btn-eq")) {
        this.realizaConta();
      }

      this.display.focus();
    });
  };

  this.btnParaDisplay = (botaoClicado) => this.display.value += botaoClicado;

  this.clearDisplay = () => this.display.value = "";

  this.apagaUm = () => this.display.value = this.display.value.slice(0, -1);
}

const calculadora = new CriaCalculadora();
calculadora.inicia();
