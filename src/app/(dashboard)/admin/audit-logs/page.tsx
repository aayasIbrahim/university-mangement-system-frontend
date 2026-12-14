import { ScrollText } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminAuditLogsPage() {
  return (
    <AdminSectionPage
      title="Audit logs"
      description="Review system activity and administrative changes."
      icon={ScrollText}
    />
  );
}
