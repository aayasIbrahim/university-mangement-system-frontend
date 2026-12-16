import ProfileModule from "@/components/modules/profile";
import { Role } from "@/types";

export default function InstructorProfilePage() {
  return <ProfileModule role={Role.INSTRUCTOR} />;
}
