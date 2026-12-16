export interface CourseEnrollment {
  id: string;
  studentId: string;
  sectionId: string;
  courseId?: string;
  semesterId?: string;
  status?: string;
  enrolledAt?: string;
  totalMark?: number | null;
  finalGradePoint?: number | null;
  finalLetterGrade?: string | null;
  classTestsMark?: number | null;
  midTermMark?: number | null;
  finalExamMark?: number | null;
  attendanceMark?: number | null;
  createdAt?: string;
  updatedAt?: string;
  course?: {
    id?: string;
    title?: string;
    code?: string;
    credits?: number;
  };
  section?: {
    id?: string;
    sectionName?: string;
    roomNumber?: string | null;
    instructorId?: string | null;
  };
  semester?: {
    id?: string;
    name?: string;
    code?: string;
  };
  student?: {
    id?: string;
    studentIdNo?: string | null;
    user?: {
      id?: string;
      firstName?: string;
      lastName?: string;
      email?: string;
    };
  };
}
