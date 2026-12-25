import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonImg,
  IonInput,
  IonText,
} from '@ionic/angular';

import { Circulo } from '../../modelo/figura-geometrica';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonImg,
    IonInput,
    IonText,
  ],
})
export class CirculoComponent implements OnInit {
  public radioStr: string = '';
  public perimetro: number = 0;
  public mostrarResultado: boolean = false;

  public constructor() {}

  public ngOnInit(): void {}

  public calcularPerimetro(): void {
    const radio = parseFloat(this.radioStr);
    if (!isNaN(radio) && radio > 0) {
      const circulo = new Circulo(radio);
      this.perimetro = circulo.calcularPerimetro();
      this.mostrarResultado = true;
    } else {
      this.mostrarResultado = false;
    }
  }
}