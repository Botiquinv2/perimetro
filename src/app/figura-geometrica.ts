export abstract class FiguraGeometrica {
  // Atributo
  private _nombre: string;

  // Constructor
  constructor(nombre: string) {
    this._nombre = nombre;
  }

  // Getter
  get nombre(): string {
    return this._nombre;
  }

  // Método abstracto
  abstract calcularPerimetro(): number;
}