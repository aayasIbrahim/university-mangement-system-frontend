import ProfileModule from "@/components/modules/profile";
import { Role } from "@/types";

export default function FinanceProfilePage() {
  return <ProfileModule role={Role.FINANCE_ADMIN} />;
}
