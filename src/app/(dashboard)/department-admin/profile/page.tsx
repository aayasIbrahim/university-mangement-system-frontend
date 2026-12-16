import ProfileModule from "@/components/modules/profile";
import { Role } from "@/types";

export default function DepartmentAdminProfilePage() {
  return <ProfileModule role={Role.DEPARTMENT_ADMIN} />;
}
