import { CreditCard } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminInvoicesPage() {
  return (
    <AdminSectionPage
      title="Invoices"
      description="View and manage university invoices."
      icon={CreditCard}
    />
  );
}
