export interface CXAnalysisResult {
  etapa: string;
  sentimiento: 'Positivo' | 'Neutro' | 'Negativo';
  puntoDeDolor: boolean;
  explicacion: string;
  recomendacion: string;
}

export enum FileType {
  IMAGE = 'image',
  VIDEO = 'video',
}

export interface UploadedFile {
  file: File;
  previewUrl: string;
  type: FileType;
}
