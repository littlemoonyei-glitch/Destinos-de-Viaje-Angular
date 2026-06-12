import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { APP_CONFIG } from './tokens/app-config.token';

import { DestinosApiClient } from './destinos/destinos-api-client';
import { DestinosApiClientDecorated } from './destinos/destinos-api-client-decorated';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { destinosReducer } from './store/reducer';
import { AppDB } from './database/app-db';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
provideHttpClient(),
AppDB,
provideStore({
  destinosState: destinosReducer
}),
    {
      provide: APP_CONFIG,
      useValue: 'Proyecto Final Angular'
    },

    {
  provide: DestinosApiClient,
  useClass: DestinosApiClientDecorated
},

{
  provide: DestinosApiClientDecorated,
  useExisting: DestinosApiClient
}
  ]
};