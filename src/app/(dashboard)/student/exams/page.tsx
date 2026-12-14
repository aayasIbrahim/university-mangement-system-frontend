import { ClipboardList } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentExamsPage() {
  return (
    <StudentSectionPage
      title="Exams & Marks"
      description="Review your exam schedules, marks, and results."
      icon={ClipboardList}
    />
  );
}
