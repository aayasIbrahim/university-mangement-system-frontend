import { BookOpen } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentCoursesPage() {
  return (
    <StudentSectionPage
      title="Courses"
      description="Browse your courses and course materials."
      icon={BookOpen}
    />
  );
}
