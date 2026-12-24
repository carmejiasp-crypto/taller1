
/**segun diagrama de clases realice una clase para cada figura
 * la clase abstracta es la clase abstracta para las tres figuras del diagrama
 * la clase abstracta calculaPerimetro() de las tres formas
 */ 
export abstract class FiguraGeometrica{
    protected nombre : string;

    constructor(nombre: string){
        this.nombre = nombre;
    }
  abstract calcularPerimetro(): number;  
}

//clase circulo

export class Circulo extends FiguraGeometrica{
    private radio: number;

    constructor(radio: number) {
        super('Circulo');
        this.radio = radio;
    }

    override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

//clase triangulo Escaleno

export class TrianguloEscaleno extends FiguraGeometrica{
    private ladoA: number;
    private ladoB: number;
    private ladoC: number;

    constructor(ladoA:number, ladoB:number, ladoC:number){
        super('Triangulo Escaleno');
        this.ladoA = ladoA;
        this.ladoB = ladoB;
        this.ladoC = ladoC;   
    }

    override calcularPerimetro(): number{
        return this.ladoA + this.ladoB + this.ladoC; 
    }
}

//Clase triangulo Equilatero

export class TrianguloEquilatero extends TrianguloEscaleno{
   constructor(ladoA: number){
    super(ladoA, ladoA, ladoA);
   }
}
