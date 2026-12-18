const test = require("node:test")
const assert = require("node:assert")
const { retornaDesculpas } = require("./index.js")
test("retorna a primeira desculpa", () => {
    assert.strictEqual(retornaDesculpas(0), "Meu gato comeu meu mouse.")
})