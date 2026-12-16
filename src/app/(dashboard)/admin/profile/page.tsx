import ProfileModule from "@/components/modules/profile";
import { Role } from "@/types";

export default function AdminProfilePage() {
  return <ProfileModule role={Role.SUPER_ADMIN} />;
}
