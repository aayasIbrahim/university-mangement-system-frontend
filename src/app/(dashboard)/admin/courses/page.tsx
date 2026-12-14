import { BookOpen } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminCoursesPage() {
  return (
    <AdminSectionPage
      title="Courses"
      description="View and manage university courses."
      icon={BookOpen}
    />
  );
}
