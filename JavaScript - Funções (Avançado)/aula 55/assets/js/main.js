function criaCalculadora() {
  return {
    display: document.querySelector(".display"),
    btnClear: document.querySelector(".btn-clear"),

    inicia() {
      this.cliqueBotoes();
      this.cliqueTeclado();
    },

    realizaConta() {
      let conta = this.display.value;

      try {
        conta = eval(conta);

        if (isNaN(conta)) {
          alert("conta inválida");
          return;
        }
        this.display.value = String(conta);
      } catch (error) {
        alert("conta inválida");
        return;
      }
    },

    cliqueTeclado() {
      this.display.addEventListener("keydown", (evento) => {
        evento.preventDefault();

        if (evento.key === "Enter") {
          evento.preventDefault();
          this.realizaConta();
        }

        if (evento.key === "Escape") {
          evento.preventDefault();
          this.clearDisplay();
        }
      });
    },

    cliqueBotoes() {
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
    },

    btnParaDisplay(botaoClicado) {
      this.display.value += botaoClicado;
    },

    clearDisplay() {
      this.display.value = "";
    },

    apagaUm() {
      this.display.value = this.display.value.slice(0, -1);
    },
  };
}

const calculadora = criaCalculadora();
calculadora.inicia();
