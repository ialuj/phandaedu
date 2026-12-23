import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FeatureCard {
  titulo: string;
  descricao: string;
  icone: string; // Vamos usar SVGs inline no HTML
  bgColor: string;
  textColor: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss',
})
export class FeaturesComponent {
  features: FeatureCard[] = [
    {
      titulo: 'Subdomínios Multi-tenant',
      descricao:
        'Cada escola tem o seu próprio URL — escola.phandtechsolutions.com — com dados completamente isolados.',
      icone: 'globe',
      bgColor: 'bg-[#F3E8E2]',
      textColor: 'text-[#D9653B]',
    },
    {
      titulo: 'Gestão de Alunos',
      descricao: 'Registo completo, matrícula em turmas e histórico académico.',
      icone: 'users',
      bgColor: 'bg-[#E8F0EE]',
      textColor: 'text-[#1A4A4B]',
    },
    {
      titulo: 'Notas e Boletins',
      descricao: 'Médias automáticas e boletins em PDF prontos a imprimir.',
      icone: 'document',
      bgColor: 'bg-[#F5F0E1]',
      textColor: 'text-[#B8860B]',
    },
    {
      titulo: 'Módulo Financeiro',
      descricao: 'Propinas, pagamentos, recibos e relatórios de inadimplência.',
      icone: 'credit-card',
      bgColor: 'bg-[#F3E8E2]',
      textColor: 'text-[#D9653B]',
    },
    {
      titulo: 'Gestão de Professores',
      descricao: 'Horários, disciplinas e contratos numa só plataforma.',
      icone: 'book',
      bgColor: 'bg-[#E8F0EE]',
      textColor: 'text-[#1A4A4B]',
    },
    {
      titulo: 'Comunicação',
      descricao: 'Avisos, notificações e email institucional por escola.',
      icone: 'bell',
      bgColor: 'bg-[#F5F0E1]',
      textColor: 'text-[#B8860B]',
    },
    // --- NOVOS CARDS ---
    {
      titulo: 'Gestão de Presenças',
      descricao:
        'Registo diário de faltas e presenças por turma, com relatórios automáticos.',
      icone: 'check-circle',
      bgColor: 'bg-[#E8F0EE]', // Verde acinzentado
      textColor: 'text-[#1A4A4B]',
    },
    {
      titulo: 'Aulas Online',
      descricao:
        'Transmissões em direto e materiais de apoio integrados na plataforma.',
      icone: 'video',
      bgColor: 'bg-[#F3E8E2]', // Bege rosado
      textColor: 'text-[#D9653B]',
    },
    {
      titulo: 'Relatórios e Dashboards',
      descricao:
        'Visualize métricas em tempo real e gere relatórios personalizados com um clique.',
      icone: 'chart-bar',
      bgColor: 'bg-[#E8F0EE]', // Verde acinzentado
      textColor: 'text-[#1A4A4B]',
    },
    {
      titulo: 'Suporte a IA',
      descricao:
        'Assistente inteligente para automatizar tarefas e responder a dúvidas frequentes.',
      icone: 'sparkles',
      bgColor: 'bg-[#F5F0E1]', // Amarelo suave
      textColor: 'text-[#B8860B]',
    },
  ];
}
