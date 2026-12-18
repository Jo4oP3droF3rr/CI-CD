const Desculpas = [
    "Meu gato comeu meu mouse.",
    "Minha mãe não pagou a energia."
]

function retornaDesculpas(index) {
    return Desculpas[index] || "Erro"
}
function geradorDesculpas() {
    const campo = document.querySelector("#desculpa-gerada")
    campo.textContent = retornaDesculpas(Math.floor(Math.random() * Desculpas.length))
}

if (typeof module !== "undefined") {
    module.exports = { retornaDesculpas }
}
