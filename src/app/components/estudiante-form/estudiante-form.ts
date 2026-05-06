import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { CreationEstudianteDto } from '../../models/estudiante.model';

@Component({
  selector: 'app-estudiante-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './estudiante-form.html',
  styleUrl: './estudiante-form.css'
})
export class EstudianteFormComponent {
  estudianteForm: FormGroup;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private estudianteService: EstudianteService
  ) {
    this.estudianteForm = this.fb.group({
      codUniversitario: ['', Validators.required],
      nombre: ['', Validators.required],
      apellidos: ['', Validators.required],
      correoInstitucional: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.estudianteForm.valid) {
      const estudiante: CreationEstudianteDto = this.estudianteForm.value;
      this.estudianteService.create(estudiante).subscribe({
        next: (id) => {
          this.successMessage = `Estudiante creado con ID: ${id}`;
          this.estudianteForm.reset();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => console.error('Error:', error)
      });
    }
  }
}
