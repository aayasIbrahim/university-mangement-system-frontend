import { UserRound } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentProfilePage() {
  return (
    <StudentSectionPage
      title="Profile"
      description="Review and manage your student account information."
      icon={UserRound}
    />
  );
}
