export interface CourseEnrollment {
  id: string;
  studentId: string;
  sectionId: string;
  classTestsMark?: number | null;
  midTermMark?: number | null;
  finalExamMark?: number | null;
  attendanceMark?: number | null;
  createdAt?: string;
  updatedAt?: string;
}
