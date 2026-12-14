import { UsersRound } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminUsersPage() {
  return (
    <AdminSectionPage
      title="Users"
      description="View and manage university user accounts."
      icon={UsersRound}
    />
  );
}
