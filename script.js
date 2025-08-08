const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Assim que chega em casa se depara que seu gato está decepado, o que poderia ser?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: ""
            },
            {
                texto: "Isso é lindo!",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "com as pernas trêmulas, anda pela casa a procura de alguém",
        alternativas: [
            {
                texto: "Utiliza um ferrolho para se proteger",
                afirmacao: "."
            },
            {
                texto: "deixa quieto e apenas limpa aquela bagunça.",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "você não achou niguém, mas quer pistas!",
        alternativas: [
            {
                texto: "acha digital de alguém",
                afirmacao: ""
            },
            {
                texto: "chama agentes policiais",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Ao final, policiais chegam e são encontradas digitais de um polegar",
        alternativas: [
            {
                texto: "deixar com os policiais",
                afirmacao: ""
            },
            {
                texto: "ir atrás por conta própria",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "são achados as digitais da influencer Virgínia, juntamente com o Felipe Netto, o que fazer?",
        alternativas: [
            {
                texto: "matá-los",
                afirmacao: "você os matou, mas agora se encontra na cadeia!"
            },
            {
                texto: "deixar com os polícia",
                afirmacao: "fodase deu tudo certo, agora basta limpar seu gato decepado "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "um tempo depois...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();