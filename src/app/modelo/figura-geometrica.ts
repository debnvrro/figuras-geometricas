export abstract class FiguraGeometrica {
  protected nombre: string;

  public constructor(nombre: string) {
    this.nombre = nombre;
  }

  public abstract calcularPerimetro(): number;
}

export class Circulo extends FiguraGeometrica {
  private radio: number;

  public constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  public override calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

export class TrianguloEscaleno extends FiguraGeometrica {
  protected ladoA: number;
  protected ladoB: number;
  protected ladoC: number;

  public constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('Triángulo Escaleno');
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  public override calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}

export class TrianguloEquilatero extends TrianguloEscaleno {
  public constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
    this.nombre = 'Triángulo Equilátero';
  }
}