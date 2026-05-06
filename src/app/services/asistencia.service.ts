import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreationAsistenciaDto } from '../models/asistencia.model';

@Injectable({
  providedIn: 'root'
})
export class AsistenciaService {
  private apiUrl = 'https://uni-backend.huansha.win/api/asistencia';

  constructor(private http: HttpClient) {}

  create(asistencia: CreationAsistenciaDto): Observable<number> {
    return this.http.post<number>(this.apiUrl, asistencia);
  }
}
