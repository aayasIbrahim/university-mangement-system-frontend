export interface SectionListQuery {
  page?: number;
  limit?: number;
  searchTerm?: string;
}

export interface Section {
  id: string;
  sectionName: string;
  capacity?: number;
  roomNumber?: string | null;
  courseId: string;
  semesterId: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
