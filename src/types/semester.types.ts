export interface SemesterListQuery {
  page?: number;
  limit?: number;
  searchTerm?: string;
}

export interface Semester {
  id: string;
  name: string;
  code: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
