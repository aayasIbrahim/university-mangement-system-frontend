import { CalendarCheck } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentAttendancePage() {
  return (
    <StudentSectionPage
      title="Attendance"
      description="Review your attendance records and class participation."
      icon={CalendarCheck}
    />
  );
}
