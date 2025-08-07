import { Routes } from '@angular/router';
import { ElevesComponent } from './components/eleves/eleves';

export const routes: Routes = [
  { path: 'eleves', component: ElevesComponent },
  { path: '**', redirectTo: 'eleves' }
];
