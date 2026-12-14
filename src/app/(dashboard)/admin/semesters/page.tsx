import { CalendarDays } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminSemestersPage() {
  return (
    <AdminSectionPage
      title="Semesters"
      description="View and manage academic semesters."
      icon={CalendarDays}
    />
  );
}
