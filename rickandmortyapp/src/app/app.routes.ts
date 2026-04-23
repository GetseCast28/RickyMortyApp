import { Routes } from '@angular/router';
import { BuscadorComponent } from './buscador/buscador.component';

export const routes: Routes = [
  { path: '', component: BuscadorComponent },
  { path: '**', redirectTo: 'inicio' }
];
