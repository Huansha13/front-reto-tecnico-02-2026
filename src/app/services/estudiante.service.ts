import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EstudianteDto, CreationEstudianteDto, UpdateEstudianteDto, PageResponse } from '../models/estudiante.model';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  private apiUrl = 'https://uni-backend.huansha.win/api/estudiantes';

  constructor(private http: HttpClient) {}

  getAll(page: number = 0, size: number = 10, sort?: string): Observable<PageResponse<EstudianteDto>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    if (sort) {
      params = params.set('sort', sort);
    }

    return this.http.get<PageResponse<EstudianteDto>>(this.apiUrl, { params });
  }

  create(estudiante: CreationEstudianteDto): Observable<number> {
    return this.http.post<number>(this.apiUrl, estudiante);
  }

  update(id: number, estudiante: UpdateEstudianteDto): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}`, estudiante);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
