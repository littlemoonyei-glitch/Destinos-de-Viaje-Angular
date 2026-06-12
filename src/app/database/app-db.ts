import Dexie, { Table } from 'dexie';

export interface Destino {
  id?: number;
  nombre: string;
}

export class AppDB extends Dexie {

  destinos!: Table<Destino, number>;

  constructor() {
    super('DestinosDB');

    this.version(1).stores({
      destinos: '++id,nombre'
    });
  }

}