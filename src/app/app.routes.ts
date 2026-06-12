import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { DestinosComponent } from './destinos/destinos';

import { authGuard } from './auth/auth.guard';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'destinos',
    component: DestinosComponent,
    canActivate: [authGuard]
  }

];