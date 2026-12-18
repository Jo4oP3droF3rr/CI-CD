const Desculpas = [
    "Meu gato comeu meu mouse.",
    "Minha mãe não pagou a energia."
]

function geradorDesculpas() {
    const campo = document.querySelector("#desculpa-gerada")
    campo.textContent = Desculpas[Math.floor(Math.random() * Desculpas.length)]
    if(campo.textContent == "") {
        campo.textContent = "Erro"
    }
}