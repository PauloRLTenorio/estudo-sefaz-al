import { Routes } from '@angular/router';
import { InicioPage } from './pages/inicio';
import { AulaPage } from './pages/aula';

export const routes: Routes = [
  { path: '', component: InicioPage, title: 'TI para a SEFAZ AL' },
  { path: 'aula/:id', component: AulaPage, title: 'Aula · TI para a SEFAZ AL' },
  { path: 'labs', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulações · TI para a SEFAZ AL' },
  { path: 'labs/:id', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulação · TI para a SEFAZ AL' },
  { path: 'questoes', loadComponent: () => import('./pages/questoes').then((m) => m.QuestoesPage), title: 'Questões · TI para a SEFAZ AL' },
  { path: 'simulado', loadComponent: () => import('./pages/simulado').then((m) => m.SimuladoPage), title: 'Simulado · TI para a SEFAZ AL' },
  { path: 'revisao', loadComponent: () => import('./pages/revisao').then((m) => m.RevisaoPage), title: 'Revisão · TI para a SEFAZ AL' },
  { path: '**', redirectTo: '' },
];
