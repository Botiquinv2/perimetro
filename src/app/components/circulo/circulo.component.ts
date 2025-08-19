import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../../circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CirculoComponent implements OnInit {
  radio!: number;
  perimetro!: number;
  mostrarResultado: boolean = false;

  constructor() { }

  ngOnInit(): void {
    // Aquí puedes agregar lógica de inicialización si fuera necesaria.
    // Por ahora, solo es necesario que el método exista para evitar el error.
  }

  calcularPerimetro() {
    const circulo = new Circulo(this.radio);
    this.perimetro = circulo.calcularPerimetro();
    this.mostrarResultado = true;
  }
}