import { BookOpen } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminProgramsPage() {
  return (
    <AdminSectionPage
      title="Programs"
      description="View and manage academic programs."
      icon={BookOpen}
    />
  );
}
