export enum EstadoAsistencia {
  ASISTIO = 'ASISTIO',
  TARDANZA = 'TARDANZA',
  FALTA = 'FALTA'
}

export interface AsistenciaDto {
  fecha: string;
  estadoAsistencia: EstadoAsistencia;
}

export interface CreationAsistenciaDto {
  idEstudiante: number;
  estado: EstadoAsistencia;
}
