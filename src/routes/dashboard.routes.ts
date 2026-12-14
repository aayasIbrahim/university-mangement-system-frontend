import { Role } from "@/types";

export const dashboardPathByRole: Record<Role, string> = {
  [Role.STUDENT]: "/student",
  [Role.INSTRUCTOR]: "/instructor",
  [Role.DEPARTMENT_ADMIN]: "/department-admin",
  [Role.REGISTRAR]: "/registrar",
  [Role.FINANCE_ADMIN]: "/finance",
  [Role.SUPER_ADMIN]: "/admin",
};
