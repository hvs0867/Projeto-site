const sonhos = {
    tranquilo: {
        nome: "Meu Futuro Tranquilo",
        icone: "../imagens/shield-check.png",
        mensagem: "Você quer construir uma aposentadoria com mais tranquilidade. Ter uma meta mensal definida é um bom começo para planejar esse caminho."
    },
    crescimento: {
        nome: "Meu Dinheiro Crescendo",
        icone: "../imagens/trending-up.png",
        mensagem: "Seu foco é fazer o dinheiro crescer. Você já transformou essa vontade em uma meta mensal que pode acompanhar e revisar."
    },
    heranca: {
        nome: "Herança Para Quem Você Ama",
        icone: "../imagens/heart.png",
        mensagem: "Seu plano também pensa em quem você ama. Definir uma meta é um primeiro passo para organizar esse desejo com cuidado."
    }
};

const surpresa = document.getElementById("surpresa");
const resultado = document.getElementById("resultado");
const botaoRevelar = document.getElementById("botao-revelar");
const mensagemErro = document.getElementById("mensagem-erro");
const linkEditar = document.getElementById("link-editar");

function carregarDados() {
    try {
        const dadosSalvos = sessionStorage.getItem("meuFuturoDados");
        return dadosSalvos ? JSON.parse(dadosSalvos) : null;
    } catch {
        return null;
    }
}

function formatarReais(valor) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(valor);
}

function mostrarFaltaDeDados() {
    mensagemErro.textContent = "Não encontramos suas respostas. Volte para a etapa 2, preencha o formulário e tente novamente.";
    mensagemErro.hidden = false;
    botaoRevelar.disabled = true;
    linkEditar.href = "pagina.html";
}

function preencherResultado(dados) {
    const sonho = sonhos[dados.sonho] || sonhos.tranquilo;
    const idade = Number(dados.idade);
    const contribuicao = Number(dados.contribuicao);
    const valorMensal = Number(dados.valorMensal);

    if (
        !Number.isFinite(idade) || idade <= 0 ||
        !Number.isFinite(contribuicao) || contribuicao < 0 ||
        !Number.isFinite(valorMensal) || valorMensal <= 0
    ) {
        mostrarFaltaDeDados();
        return;
    }

    document.getElementById("icone-sonho").src = sonho.icone;
    document.getElementById("nome-sonho").textContent = sonho.nome;
    document.getElementById("mensagem-personalizada").textContent = sonho.mensagem;
    document.getElementById("idade-resultado").textContent = `${idade} anos`;
    document.getElementById("contribuicao-resultado").textContent = `${contribuicao} ${contribuicao === 1 ? "ano" : "anos"}`;
    document.getElementById("valor-resultado").textContent = `${formatarReais(valorMensal)} / mês`;
    linkEditar.href = `pagina.html?sonho=${encodeURIComponent(dados.sonho || "tranquilo")}`;
}

const dados = carregarDados();

if (dados) {
    preencherResultado(dados);
} else {
    mostrarFaltaDeDados();
}

botaoRevelar.addEventListener("click", function () {
    surpresa.hidden = true;
    resultado.hidden = false;
    botaoRevelar.setAttribute("aria-expanded", "true");
    document.getElementById("titulo-resultado")?.focus();
});
