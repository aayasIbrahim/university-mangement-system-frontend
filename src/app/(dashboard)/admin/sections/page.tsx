import { Layers } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminSectionsPage() {
  return (
    <AdminSectionPage
      title="Sections"
      description="View and manage course sections."
      icon={Layers}
    />
  );
}
