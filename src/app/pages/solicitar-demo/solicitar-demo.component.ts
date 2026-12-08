import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-solicitar-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './solicitar-demo.component.html',
  styleUrl: './solicitar-demo.component.scss',
})
export class SolicitarDemoComponent implements OnInit {
  demoForm!: FormGroup;
  submetido = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.demoForm = this.fb.group({
      nomeEscola: ['', Validators.required],
      emailDirector: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
      numeroAlunos: ['', Validators.required],
      mensagem: [''],
    });
  }

  onSubmit() {
    if (this.demoForm.valid) {
      console.log('Dados do formulário:', this.demoForm.value);
      this.submetido = true;
      // Aqui faria a chamada HTTP para o backend
    } else {
      // Marcar todos os campos como "touched" para mostrar os erros
      Object.keys(this.demoForm.controls).forEach((key) => {
        this.demoForm.get(key)?.markAsTouched();
      });
    }
  }
}
