import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { SolicitarDemoComponent } from './pages/solicitar-demo/solicitar-demo.component';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
    title: 'PhandaEdu - A escola do futuro, hoje.',
  },
  {
    path: 'solicitar-demo',
    component: SolicitarDemoComponent,
    title: 'Solicitar Demo - PhandaEdu',
  },
  // { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '' }, // Redireciona qualquer rota desconhecida para a home
];
