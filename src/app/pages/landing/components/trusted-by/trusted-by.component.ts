import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trusted-by',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trusted-by.component.html',
  styleUrl: './trusted-by.component.scss',
})
export class TrustedByComponent {
  // Lista de escolas parceiras (pode vir de um serviço/API no futuro)
  escolas: string[] = [
    'Escola Secundária Josina Machel',
    'Colégio Bom Jesus',
    'Instituto Comercial de Maputo',
    'Escola Primária Unidade',
    'Colégio Internacional de Nampula',
  ];
}
