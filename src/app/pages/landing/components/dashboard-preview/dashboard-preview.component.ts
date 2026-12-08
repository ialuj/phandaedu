import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface StatCard {
  label: string;
  valor: string;
  variacao: string;
  variacaoPositiva: boolean;
  icone: string;
  bgColor: string;
  textColor: string;
}

interface Atividade {
  tipo: 'matricula' | 'pagamento' | 'nota' | 'aviso';
  descricao: string;
  detalhe: string;
  tempo: string;
  cor: string;
}

@Component({
  selector: 'app-dashboard-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-preview.component.html',
  styleUrl: './dashboard-preview.component.scss',
})
export class DashboardPreviewComponent {
  stats: StatCard[] = [
    {
      label: 'Total de Alunos',
      valor: '1.247',
      variacao: '+12%',
      variacaoPositiva: true,
      icone: 'users',
      bgColor: 'bg-white',
      textColor: 'text-[#D9653B]',
    },
    {
      label: 'Professores',
      valor: '89',
      variacao: '+3',
      variacaoPositiva: true,
      icone: 'book',
      bgColor: 'bg-white',
      textColor: 'text-[#1A4A4B]',
    },
    {
      label: 'Receita Mensal',
      valor: '6.2M MT',
      variacao: '+8%',
      variacaoPositiva: true,
      icone: 'money',
      bgColor: 'bg-[#E8F5E9]',
      textColor: 'text-[#2E7D32]',
    },
    {
      label: 'Inadimplência',
      valor: '6%',
      variacao: '-2%',
      variacaoPositiva: true,
      icone: 'chart',
      bgColor: 'bg-[#FFF3E0]',
      textColor: 'text-[#E65100]',
    },
  ];

  desempenho: { turma: string; percentagem: number }[] = [
    { turma: '12ª Classe A', percentagem: 88 },
    { turma: '11ª Classe B', percentagem: 76 },
    { turma: '10ª Classe A', percentagem: 82 },
    { turma: '9ª Classe C', percentagem: 71 },
    { turma: '8ª Classe B', percentagem: 79 },
  ];

  atividades: Atividade[] = [
    {
      tipo: 'matricula',
      descricao: 'Matrícula: Ana Machava',
      detalhe: '10ª Classe',
      tempo: '2 min atrás',
      cor: 'bg-[#D9653B]',
    },
    {
      tipo: 'pagamento',
      descricao: 'Pagamento: João Sitoe',
      detalhe: '850 MT',
      tempo: '15 min atrás',
      cor: 'bg-[#4CAF50]',
    },
    {
      tipo: 'nota',
      descricao: 'Notas: Matemática 9ªB',
      detalhe: 'Prof. Nhantumbo',
      tempo: '1h',
      cor: 'bg-[#1A4A4B]',
    },
    {
      tipo: 'aviso',
      descricao: 'Aviso publicado',
      detalhe: 'Reunião de pais',
      tempo: '2h',
      cor: 'bg-[#FFC107]',
    },
  ];
}
