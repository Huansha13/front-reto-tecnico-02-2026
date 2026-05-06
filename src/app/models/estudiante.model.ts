export interface EstudianteDto {
  id?: number;
  codUniversitario: string;
  apellido: string;
  nombre: string;
  correoInstitucional: string;
}

export interface CreationEstudianteDto {
  codUniversitario: string;
  nombre: string;
  apellidos: string;
  correoInstitucional: string;
}

export interface UpdateEstudianteDto {
  nombre?: string;
  apellidos?: string;
  correoInstitucional?: string;
}

export interface PageResponse<T> {
  content: T[];
  pageable: any;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}
