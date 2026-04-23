import { Routes } from '@angular/router';
import { BuscadorComponent } from './buscador/buscador.component';

export const routes: Routes = [
  { path: '', component: BuscadorComponent },
  // Ruta para errores 404 (debe ir al final)
  { path: '**', redirectTo: 'inicio' }
];
