import type { UserRole } from "../../../types/roles";

export const UserStatus = {
  Active: "Active",
  Inactive: "Inactive",
  Suspended: "Suspended",
} as const;

export type UserStatus =
  (typeof UserStatus)[keyof typeof UserStatus];

export interface User {
  id: number;
  employeeNo: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  lastLogin?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}