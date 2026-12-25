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

import { TrianguloEscaleno } from '../../modelo/figura-geometrica';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
export class TrianguloComponent implements OnInit {
  public ladoAStr: string = '';
  public ladoBStr: string = '';
  public ladoCStr: string = '';
  public perimetro: number = 0;
  public mostrarResultado: boolean = false;

  public constructor() {}

  public ngOnInit(): void {}

  public calcularPerimetro(): void {
    const a = parseFloat(this.ladoAStr);
    const b = parseFloat(this.ladoBStr);
    const c = parseFloat(this.ladoCStr);

    if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a > 0 && b > 0 && c > 0) {
      const triangulo = new TrianguloEscaleno(a, b, c);
      this.perimetro = triangulo.calcularPerimetro();
      this.mostrarResultado = true;
    } else {
      this.mostrarResultado = false;
    }
  }
}