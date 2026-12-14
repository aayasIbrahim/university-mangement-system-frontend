import { CreditCard } from "lucide-react";
import { StudentSectionPage } from "@/components/dashboard/student-section-page";

export default function StudentInvoicesPage() {
  return (
    <StudentSectionPage
      title="My Invoices"
      description="Review your university invoices and payment information."
      icon={CreditCard}
    />
  );
}
