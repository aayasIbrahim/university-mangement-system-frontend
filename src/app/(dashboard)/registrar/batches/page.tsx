import { Layers } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminBatchesPage() {
  return (
    <AdminSectionPage
      title="Batches"
      description="View and manage student batches."
      icon={Layers}
    />
  );
}
