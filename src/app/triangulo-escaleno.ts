import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {
  // Atributos
  private _ladoA: number;
  private _ladoB: number;
  private _ladoC: number;

  // Constructor
  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('triángulo');
    this._ladoA = ladoA;
    this._ladoB = ladoB;
    this._ladoC = ladoC;
  }

  // Getters
  get ladoA(): number {
    return this._ladoA;
  }
  get ladoB(): number {
    return this._ladoB;
  }
  get ladoC(): number {
    return this._ladoC;
  }

  // Implementación del método abstracto
  calcularPerimetro(): number {
    return this._ladoA + this._ladoB + this._ladoC;
  }
}