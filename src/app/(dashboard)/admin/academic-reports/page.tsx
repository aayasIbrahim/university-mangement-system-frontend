import { BarChart3 } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminAcademicReportsPage() {
  return (
    <AdminSectionPage
      title="Academic reports"
      description="Review academic performance and university reports."
      icon={BarChart3}
    />
  );
}
