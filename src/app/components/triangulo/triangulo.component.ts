
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from '../../triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TrianguloComponent implements OnInit {
  ladoA!: number;
  ladoB!: number;
  ladoC!: number;
  perimetro!: number;
  mostrarResultado: boolean = false;

  constructor() { }

  ngOnInit(): void {
    // El método debe estar presente para cumplir con la interfaz OnInit.
  }

  calcularPerimetro() {
    const triangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
    this.perimetro = triangulo.calcularPerimetro();
    this.mostrarResultado = true;
  }
}