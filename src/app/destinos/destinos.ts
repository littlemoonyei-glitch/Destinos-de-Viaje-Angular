import { Component, inject, OnInit } from '@angular/core';
import { DestinosService } from './destinos.service';

import { TrackClickDirective }
from '../directives/track-click.directive';

@Component({
  selector: 'app-destinos',
  standalone: true,
  templateUrl: './destinos.html',
  imports: [TrackClickDirective]
})
export class DestinosComponent implements OnInit {

  destinos: any[] = [];

  private destinosService = inject(DestinosService);

  ngOnInit(): void {

    this.destinosService
      .getDestinos()
      .subscribe((data: any[]) => {

        this.destinos = data;

      });

  }

agregarDestinoPrueba() {

  console.log('Botón presionado');

  const nombre =
    'Destino ' + Date.now();

  this.destinosService
    .agregarDestino(nombre);

}

}