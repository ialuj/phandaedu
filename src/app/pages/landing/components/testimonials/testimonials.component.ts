import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  citacao: string;
  nome: string;
  cargo: string;
  iniciais: string;
  corAvatar: string;
  corTexto: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      citacao:
        'O PhandaEdu transformou completamente a forma como gerimos a nossa escola. O que antes levava dias, agora fazemos em minutos.',
      nome: 'Dra. Amélia Sitoe',
      cargo: 'Directora · Colégio Bom Jesus, Maputo',
      iniciais: 'AS',
      corAvatar: 'bg-[#FBECE7]',
      corTexto: 'text-[#D9653B]',
    },
    {
      citacao:
        'A gestão financeira ficou muito mais transparente. Os pais conseguem ver os pagamentos e nós temos relatórios automáticos.',
      nome: 'Prof. Carlos Nhantumbo',
      cargo: 'Director Administrativo · Instituto Comercial de Maputo',
      iniciais: 'CN',
      corAvatar: 'bg-[#FBECE7]',
      corTexto: 'text-[#D9653B]',
    },
    {
      citacao:
        'Os boletins automáticos poupam-nos imenso tempo. Os professores lançam as notas e o sistema calcula tudo.',
      nome: 'Dra. Fátima Mondlane',
      cargo: 'Directora Pedagógica · Escola Secundária Josina Machel',
      iniciais: 'FM',
      corAvatar: 'bg-[#FBECE7]',
      corTexto: 'text-[#D9653B]',
    },
  ];
}
