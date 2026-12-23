import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Step {
  numero: string;
  titulo: string;
  descricao: string;
}

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss',
})
export class HowItWorksComponent {
  steps: Step[] = [
    {
      numero: '01',
      titulo: 'Criamos o seu subdomínio',
      descricao:
        'A sua escola fica online em minutos com o endereço escola.phandtechsolutions.com.',
    },
    {
      numero: '02',
      titulo: 'Configura a sua escola',
      descricao:
        'Adicione alunos, professores, turmas e disciplinas com facilidade.',
    },
    {
      numero: '03',
      titulo: 'Todos se ligam',
      descricao:
        'Administradores, professores, pais e alunos acedem à plataforma.',
    },
  ];
}
