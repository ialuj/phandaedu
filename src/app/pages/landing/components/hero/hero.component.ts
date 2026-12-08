import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  // Aqui pode adicionar lógica futura, como abrir um modal de demo
  solicitarDemo() {
    console.log('Botão Solicitar Demo clicado');
  }
}
