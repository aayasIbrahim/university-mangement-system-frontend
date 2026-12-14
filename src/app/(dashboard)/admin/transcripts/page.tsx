import { FileText } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminTranscriptsPage() {
  return (
    <AdminSectionPage
      title="Transcripts"
      description="Review and manage student academic transcripts."
      icon={FileText}
    />
  );
}
