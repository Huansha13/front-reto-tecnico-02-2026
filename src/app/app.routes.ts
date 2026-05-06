import { Routes } from '@angular/router';
import { EstudianteListComponent } from './components/estudiante-list/estudiante-list';
import { EstudianteFormComponent } from './components/estudiante-form/estudiante-form';
import { AsistenciaFormComponent } from './components/asistencia-form/asistencia-form';

export const routes: Routes = [
  { path: '', redirectTo: '/estudiantes', pathMatch: 'full' },
  { path: 'estudiantes', component: EstudianteListComponent },
  { path: 'nuevo-estudiante', component: EstudianteFormComponent },
  { path: 'asistencia', component: AsistenciaFormComponent }
];
