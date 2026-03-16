const Piramide = require('../models/Piramide')

describe('teste unitario da classe Piramide e seus metodos', ()=>{
    test('teste do metodo calcular areaBase', ()=>{
        const aresta = 2

        const piramide = new Piramide(aresta)
        const area = piramide.calcularBase()

        expect(area).toBeCloseTo(10.392, 3)
    })

    test('teste do metodo calcular areaLateral', ()=>{
        const aresta = 2

        const piramide = new Piramide(aresta)
        const areaLateral = piramide.calcularLateral()

        expect(areaLateral).toBeCloseTo(62.352, 3)
    })
    test('teste do metodo calcularVolume', ()=>{
        const altura = 2
        const aresta = 2

        const piramide = new Piramide(altura,aresta)
        const vol = piramide.calcularVolume()
        expect(vol).toBeCloseTo(6.928, 3)
    })
})
