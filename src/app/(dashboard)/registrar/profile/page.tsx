import ProfileModule from "@/components/modules/profile";
import { Role } from "@/types";

export default function RegistrarProfilePage() {
  return <ProfileModule role={Role.REGISTRAR} />;
}
