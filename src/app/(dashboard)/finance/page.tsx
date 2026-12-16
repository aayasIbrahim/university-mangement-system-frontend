import { CalendarDays, CreditCard, UserRound } from "lucide-react";
import { RoleDashboardOverview } from "@/components/dashboard/role-dashboard-overview";

const links = [
  {
    title: "Invoices",
    description: "Create, review, and settle student invoices.",
    href: "/finance/invoices",
    icon: CreditCard,
  },
  {
    title: "Semesters",
    description: "Check the semesters used for billing and reporting.",
    href: "/finance/semesters",
    icon: CalendarDays,
  },
  {
    title: "Profile",
    description: "Update your account details and credentials.",
    href: "/finance/profile",
    icon: UserRound,
  },
] as const;

export default function FinanceOverviewPage() {
  return (
    <RoleDashboardOverview
      title="Finance admin"
      description="Review university invoices and manage finance operations from one place."
      links={[...links]}
    />
  );
}
