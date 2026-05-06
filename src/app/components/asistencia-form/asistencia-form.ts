import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AsistenciaService } from '../../services/asistencia.service';
import { EstudianteService } from '../../services/estudiante.service';
import { EstadoAsistencia, CreationAsistenciaDto } from '../../models/asistencia.model';
import { EstudianteDto } from '../../models/estudiante.model';

@Component({
  selector: 'app-asistencia-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './asistencia-form.html',
  styleUrl: './asistencia-form.css'
})
export class AsistenciaFormComponent implements OnInit {
  asistenciaForm: FormGroup;
  estudiantes: EstudianteDto[] = [];
  estados = Object.values(EstadoAsistencia);
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private asistenciaService: AsistenciaService,
    private estudianteService: EstudianteService
  ) {
    this.asistenciaForm = this.fb.group({
      idEstudiante: ['', Validators.required],
      estado: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadEstudiantes();
  }

  loadEstudiantes(): void {
    this.estudianteService.getAll(0, 100).subscribe({
      next: (response) => this.estudiantes = response.content,
      error: (error) => console.error('Error:', error)
    });
  }

  onSubmit(): void {
    if (this.asistenciaForm.valid) {
      const asistencia: CreationAsistenciaDto = {
        ...this.asistenciaForm.value,
        idEstudiante: Number(this.asistenciaForm.value.idEstudiante)
      };
      this.asistenciaService.create(asistencia).subscribe({
        next: (id) => {
          this.successMessage = `Asistencia registrada con ID: ${id}`;
          this.asistenciaForm.reset();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => console.error('Error:', error)
      });
    }
  }
}
