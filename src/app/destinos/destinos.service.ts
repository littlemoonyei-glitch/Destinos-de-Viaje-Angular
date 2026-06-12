import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Store } from '@ngrx/store';

import { agregarDestino } from '../store/actions';

import { AppDB } from '../database/app-db';

@Injectable({
  providedIn: 'root'
})
export class DestinosService {

  private http = inject(HttpClient);

  constructor(
    private store: Store,
    private db: AppDB
  ) {}

  getDestinos() {
    return this.http.get<any[]>(
      'http://localhost:3000/api/destinos'
    );
  }

  agregarDestinoPrueba() {

  alert('Botón presionado');

}
  agregarDestino(nombre: string) {

    this.http.post<any>(
      'http://localhost:3000/api/destinos',
      {
        nombre
      }
    )
    .subscribe(async respuesta => {

      if (respuesta.success) {

        this.store.dispatch(
          agregarDestino({
            destino: respuesta.destino
          })
        );

        await this.db.destinos.add(
          respuesta.destino
        );

        console.log(
          'Guardado en Redux y Dexie'
        );

      }

    });

  }

}