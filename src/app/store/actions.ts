import { createAction, props } from '@ngrx/store';

export const agregarDestino = createAction(
  '[Destinos] Agregar',
  props<{ destino: any }>()
);