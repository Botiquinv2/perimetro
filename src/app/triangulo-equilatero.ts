import { TrianguloEscaleno } from './triangulo-escaleno';

export class TrianguloEquilatero extends TrianguloEscaleno {
  // Constructor
  constructor(lado: number) {
    super(lado, lado, lado);
  }
}