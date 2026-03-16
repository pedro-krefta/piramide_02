export default class Piramide {
    constructor(altura,aresta){
     this.altura = altura
     this.aresta = aresta
    }

    calcularBase(){
        return (3 * 1.732) * ((this.aresta * this.aresta) / 2)
    }

    calcularApotemaB(){
        return  this.aresta * (1.732/2)
    }

    calcularApotemaPiramide(){
       return Math.sqrt((this.aresta * this.aresta) + (this.calcularApotemaB() * this.calcularApotemaB()))
    }

    calcularLateral(){
        return 3 * this.aresta * Math.sqrt((this.aresta * this.aresta) + (this.calcularApotemaB() * this.calcularApotemaB()))
    }

    calcularVolume(){
        return (1/3) * this.calcularBase() * this.altura
    }
}

