import Piramide from './models/Piramide.js'

let respostas = document.getElementById('respostas')
let btnCalcular = document.getElementById('btnCalcular')

btnCalcular.addEventListener('click', (e)=>{
    e.preventDefault()

    let altura = Number(document.getElementById('altura').value)
    let aresta = Number(document.getElementById('aresta').value)

    const piramide = new Piramide(altura, aresta)
const areaBase = piramide.calcularBase()
const apotemaBase = piramide.calcularApotemaB()
const apotemaPiramide = piramide.calcularApotemaPiramide()
const areaLateral = piramide.calcularLateral()
const volume = piramide.calcularVolume()

 respostas.innerHTML = ``
 respostas.innerHTML += `
 <p>a area da base é de ${areaBase.toFixed(3)}</p>
 <p>a area lateral é de ${areaLateral.toFixed(3)}</p>
 <p>o volume é de ${areaLateral.toFixed(3)}</p>`
})



