import ProfileModule from "@/components/modules/profile";
import { Role } from "@/types";

export default function StudentProfilePage() {
  return <ProfileModule role={Role.STUDENT} />;
}
