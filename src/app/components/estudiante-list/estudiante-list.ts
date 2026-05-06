import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { EstudianteDto, PageResponse } from '../../models/estudiante.model';

@Component({
  selector: 'app-estudiante-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiante-list.html',
  styleUrl: './estudiante-list.css'
})
export class EstudianteListComponent implements OnInit {
  estudiantes: EstudianteDto[] = [];
  totalElements = 0;
  totalPages = 0;
  currentPage = 0;
  pageSize = 10;
  editingId: number | null = null;
  editForm: any = {};

  constructor(private estudianteService: EstudianteService) {}

  ngOnInit(): void {
    this.loadEstudiantes();
  }

  loadEstudiantes(): void {
    this.estudianteService.getAll(this.currentPage, this.pageSize)
      .subscribe({
        next: (response: PageResponse<EstudianteDto>) => {
          this.estudiantes = response.content;
          this.totalElements = response.totalElements;
          this.totalPages = response.totalPages;
        },
        error: (error) => console.error('Error:', error)
      });
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadEstudiantes();
  }

  deleteEstudiante(id: number): void {
    if (confirm('¿Está seguro de eliminar este estudiante?')) {
      this.estudianteService.delete(id).subscribe({
        next: () => this.loadEstudiantes(),
        error: (error) => console.error('Error:', error)
      });
    }
  }

  startEdit(estudiante: EstudianteDto): void {
    this.editingId = estudiante.id!;
    this.editForm = {
      nombre: estudiante.nombre,
      apellidos: estudiante.apellido,
      correoInstitucional: estudiante.correoInstitucional
    };
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editForm = {};
  }

  saveEdit(id: number): void {
    this.estudianteService.update(id, this.editForm).subscribe({
      next: () => {
        this.editingId = null;
        this.loadEstudiantes();
      },
      error: (error) => console.error('Error:', error)
    });
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }
}
