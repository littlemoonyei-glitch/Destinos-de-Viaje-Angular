import { Component, inject, OnInit } from '@angular/core';
import { DestinosService } from './destinos.service';

@Component({
  selector: 'app-destinos',
  standalone: true,
  templateUrl: './destinos.html'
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

    const nombre =
      'Destino ' + Date.now();

    this.destinosService
      .agregarDestino(nombre);

  }

}