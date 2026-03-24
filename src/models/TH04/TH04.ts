// src/models/TH04/TH04.ts

export type FieldType = 'string' | 'number' | 'date';

export interface DynamicField {
  id: string;
  name: string;
  type: FieldType;
}

export interface RegistryBook {
  id: string;
  year: number;
  currentNumber: number; // số vào sổ hiện tại
}

export interface Decision {
  id: string;
  soQD: string;
  ngayBanHanh: string;
  trichYeu: string;
  registryBookId: string;
  lookupCount: number;
}

export interface Diploma {
  id: string;
  soVaoSo: number;
  soHieu: string;
  msv: string;
  hoTen: string;
  ngaySinh: string;
  decisionId: string;

  dynamicData: Record<string, any>;
}