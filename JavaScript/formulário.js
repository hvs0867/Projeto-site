
const formulario = document.getElementById("formulario");

const idade = document.getElementById("idade");
const contribuicao = document.getElementById("contribuicao");
const valor = document.getElementById("valor");

const mensagemErro = document.getElementById("mensagem-erro");
const sonho = new URLSearchParams(window.location.search).get("sonho") || "tranquilo";

// FORMATAR VALOR EM REAIS

valor.addEventListener("input", function () {

    let numero = this.value.replace(/\D/g, "");

    if (numero === "") {
        this.value = "";
        return;
    }

    numero = (Number(numero) / 100).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    this.value = "R$ " + numero;

});

// VALIDAR FORMULÁRIO

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const idadeValor = Number(idade.value);
    const contribuicaoValor = Number(contribuicao.value);

    const valorDigitado = valor.value.replace(/\D/g, "");

    mensagemErro.textContent = "";

    if (!idade.value || !contribuicao.value || !valorDigitado) {

        mensagemErro.textContent = "Preencha todos os campos para continuar.";
        return;

    }

    if (idadeValor < 18 || idadeValor > 120) {

        if (idadeValor < 18) {
            mensagemErro.textContent = "A idade mínima é 18 anos.";
        } else {
            mensagemErro.textContent = "Informe uma idade válida.";
        }
        idade.focus();
        return;

    }

    if (contribuicaoValor < 0 || contribuicaoValor > idadeValor) {

        mensagemErro.textContent = "Informe um tempo de contribuição válido.";
        contribuicao.focus();
        return;

    }

    const dados = {
        sonho,
        idade: idadeValor,
        contribuicao: contribuicaoValor,
        valorMensal: Number(valorDigitado) / 100
    };

    sessionStorage.setItem("meuFuturoDados", JSON.stringify(dados));
    window.location.href = "resultado.html";

});
