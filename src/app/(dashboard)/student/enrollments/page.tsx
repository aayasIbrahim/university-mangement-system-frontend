import { UsersRound } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentEnrollmentsPage() {
  return (
    <StudentSectionPage
      title="My Enrollments"
      description="Review the courses and sections you are enrolled in."
      icon={UsersRound}
    />
  );
}
