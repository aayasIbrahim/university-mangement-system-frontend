export enum CourseType {
  CORE = "CORE",
  ELECTIVE = "ELECTIVE",
  NON_CREDIT = "NON_CREDIT",
}

export interface CourseListQuery {
  page?: number;
  limit?: number;
  searchTerm?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  type: CourseType;
  departmentId: string;
  semesterId: string;
  programId: string;
  prerequisites?: string[];
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
