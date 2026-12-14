export interface Department {
  id: string;
  name: string;
  code: string;
  description: string | null;
  adminId: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DepartmentProgram {
  id: string;
  name: string;
  code?: string;
}