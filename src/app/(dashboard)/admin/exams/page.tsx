import { ClipboardList } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminExamsPage() {
  return (
    <AdminSectionPage
      title="Exams"
      description="Manage examinations and review academic results."
      icon={ClipboardList}
    />
  );
}
