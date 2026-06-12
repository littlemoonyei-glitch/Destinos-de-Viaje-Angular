import { createReducer, on } from '@ngrx/store';
import { agregarDestino } from './actions';
import { initialState } from './state';

export const destinosReducer = createReducer(

  initialState,

  on(agregarDestino, (state, { destino }) => ({
    ...state,
    destinos: [...state.destinos, destino]
  }))

);