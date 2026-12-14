export enum ProgramType {
  UNDERGRADUATE = "UNDERGRADUATE",
  GRADUATE = "GRADUATE",
  POSTGRADUATE = "POSTGRADUATE",
  DIPLOMA = "DIPLOMA",
}

export interface Program {
  id: string;
  name: string;
  code: string;
  degree: string | null;
  durationYears: number | null;
  description: string | null;
  totalCredits: number;
  type: ProgramType;
  departmentId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
