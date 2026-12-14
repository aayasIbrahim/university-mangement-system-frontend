import { FileText } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentTranscriptsPage() {
  return (
    <StudentSectionPage
      title="Transcripts"
      description="Access your academic transcript and course history."
      icon={FileText}
    />
  );
}
