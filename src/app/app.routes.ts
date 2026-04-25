import { Routes } from '@angular/router';
import { IntegrantesComponent } from './integrantes/integrantes';

export const routes: Routes = [
  { path: '', redirectTo: '/integrantes', pathMatch: 'full' },
  { path: 'integrantes', component: IntegrantesComponent }
];
