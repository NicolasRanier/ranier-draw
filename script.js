// Capturando os elementos do HTML
const NumeroMinimo = document.querySelector("#numero-minimo")
const NumeroMaximo = document.querySelector("#numero-maximo")
const NumeroSorteado = document.querySelector("#numero-sorteado")
const MensagemErro = document.querySelector("#mensagem-erro")
const MensagemResultado = document.querySelector("#mensagem-resultado")
const NumerosDisponiveis = document.querySelector("#numeros-disponiveis")
const TotalSorteios = document.querySelector("#total-sorteios")
const Sortear = document.querySelector("#btn-sortear")
const Reiniciar = document.querySelector("#btn-reiniciar")

// Contador de sorteios realizados
let Contador = 0

// Função responsável pelo sorteio
function SortearNumero() {

    // Convertendo os valores para números
    const NumeroMinimoNumero = Number(NumeroMinimo.value)
    const NumeroMaximoNumero = Number(NumeroMaximo.value)

    // Validação do número mínimo vazio
    if (NumeroMinimo.value === "") {
        MensagemErro.innerText = "Informe o número mínimo"
        return
    }

    // Validação do número mínimo positivo
    if (NumeroMinimoNumero <= 0) {
        MensagemErro.innerText = "Informe um número mínimo maior que 0"
        return
    }

    // Validação do número máximo vazio
    if (NumeroMaximo.value === "") {
        MensagemErro.innerText = "Informe o número máximo"
        return
    }

    // Validação do número máximo positivo
    if (NumeroMaximoNumero <= 0) {
        MensagemErro.innerText = "Informe um número máximo maior que 0"
        return
    }

    // Validação da ordem dos números
    if (NumeroMinimoNumero > NumeroMaximoNumero) {
        MensagemErro.innerText = "O número mínimo deve ser menor que o máximo"
        return
    }

    // Validação de números iguais
    if (NumeroMinimoNumero === NumeroMaximoNumero) {
        MensagemErro.innerText = "Os números não podem ser iguais"
        return
    }

    // Validação do número mínimo inteiro
    if (!Number.isInteger(NumeroMinimoNumero)) {
        MensagemErro.innerText = "Informe um número mínimo inteiro"
        return
    }

    // Validação do número máximo inteiro
    if (!Number.isInteger(NumeroMaximoNumero)) {
        MensagemErro.innerText = "Informe um número máximo inteiro"
        return
    }

    // Limpa a mensagem de erro
    MensagemErro.innerText = ""

    // Exibe a mensagem durante a animação
    MensagemResultado.innerText = "Sorteando..."

    // Desabilita os botões e os inputs
    Sortear.disabled = true
    Reiniciar.disabled = true
    NumeroMinimo.disabled = true
    NumeroMaximo.disabled = true

    // Gera números temporários a cada 80 milissegundos
    const Intervalo = setInterval(function () {

        const NumeroTemporario = Math.floor(Math.random() *
            (NumeroMaximoNumero - NumeroMinimoNumero + 1)) + NumeroMinimoNumero

        NumeroSorteado.innerText = NumeroTemporario

    }, 80)

    // Finaliza a animação após dois segundos
    setTimeout(function () {

        // Interrompe a troca de números
        clearInterval(Intervalo)

        // Gera o número vencedor
        const Resultado = Math.floor(Math.random() *
            (NumeroMaximoNumero - NumeroMinimoNumero + 1)) + NumeroMinimoNumero

        // Exibe o resultado definitivo
        NumeroSorteado.innerText = Resultado
        MensagemResultado.innerText = "Número vencedor!"

        // Calcula a quantidade de números disponíveis
        NumerosDisponiveis.innerText = NumeroMaximoNumero - NumeroMinimoNumero + 1

        // Atualiza o contador de sorteios
        Contador++
        TotalSorteios.innerText = Contador

        // Habilita novamente os botões e os inputs
        Sortear.disabled = false
        Reiniciar.disabled = false
        NumeroMinimo.disabled = false
        NumeroMaximo.disabled = false

    }, 2000)

}

// Função responsável por reiniciar o sistema
function ReiniciarTudo() {

    NumeroMinimo.value = ""
    NumeroMaximo.value = ""
    NumeroSorteado.innerText = "--"
    MensagemResultado.innerText = "Aguardando sorteio"
    NumerosDisponiveis.innerText = "0"
    TotalSorteios.innerText = "0"
    MensagemErro.innerText = ""

    // Zera o contador
    Contador = 0

}

// Eventos dos botões
Sortear.addEventListener("click", SortearNumero)
Reiniciar.addEventListener("click", ReiniciarTudo)