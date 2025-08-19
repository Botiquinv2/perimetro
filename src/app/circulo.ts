import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
  // Atributo
  private _radio: number;

  // Constructor
  constructor(radio: number) {
    super('círculo');
    this._radio = radio;
  }

  // Getter
  get radio(): number {
    return this._radio;
  }

  // Implementación del método abstracto
  calcularPerimetro(): number {
    return 2 * Math.PI * this._radio;
  }
}