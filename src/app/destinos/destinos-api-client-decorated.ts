import { Injectable } from '@angular/core';
import { DestinosApiClient } from './destinos-api-client';

@Injectable()
export class DestinosApiClientDecorated
  extends DestinosApiClient {

  getAll(): string[] {

    return [
      'París',
      'Roma',
      'Madrid',
      'Londres'
    ];

  }

}