import { FileCheck2 } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminApplicationsPage() {
  return (
    <AdminSectionPage
      title="Student applications"
      description="Review and manage student applications."
      icon={FileCheck2}
    />
  );
}
