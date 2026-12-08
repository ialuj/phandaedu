import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necessário para o [(ngModel)]

@Component({
  selector: 'app-cta-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cta-form.component.html',
  styleUrl: './cta-form.component.scss',
})
export class CtaFormComponent {
  formData = {
    nomeEscola: '',
    emailDirector: '',
  };

  submeterFormulario() {
    // Lógica para enviar os dados para o backend
    console.log('Dados submetidos:', this.formData);
    alert('Obrigado! Entraremos em contacto em breve.');
    this.formData = { nomeEscola: '', emailDirector: '' }; // Limpar form
  }
}
