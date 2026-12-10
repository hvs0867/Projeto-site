const botoesObjetivo = document.querySelectorAll("#botao button");
const seletorObjetivo = document.querySelector("#botao");

botoesObjetivo.forEach((botao, indiceSelecionado) => {
    botao.addEventListener("click", () => {
        seletorObjetivo.classList.toggle("valor-total", indiceSelecionado === 1);

        botoesObjetivo.forEach((opcao, indice) => {
            opcao.setAttribute("aria-pressed", String(indice === indiceSelecionado));
        });
    });
});
