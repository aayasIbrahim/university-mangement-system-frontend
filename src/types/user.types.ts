export enum Role {
  STUDENT = "STUDENT",
  INSTRUCTOR = "INSTRUCTOR",
  DEPARTMENT_ADMIN = "DEPARTMENT_ADMIN",
  REGISTRAR = "REGISTRAR",
  FINANCE_ADMIN = "FINANCE_ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

export enum UserStatus {
  ACTIVE = "ACTIVE",
  BLOCKED = "BLOCKED",
  DELETED = "DELETED",
}

export enum AuthProvider {
  CREDENTIAL = "CREDENTIAL",
  GOOGLE = "GOOGLE",
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  phone: string | null;
  googleId: string | null;
  authProvider: AuthProvider;
  emailVerified: boolean;
  emailVerifiedAt: string | null;
  role: Role;
  status: UserStatus;
  isActive: boolean;
  needPasswordChange: boolean;
  imageUrl: string;
  imagePublicId: string;
  isDeleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  studentProfile?: {
    address?: string | null;
    emergencyPhone?: string | null;
  } | null;
}