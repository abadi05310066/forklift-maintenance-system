import type { User } from "../types/user";
import { UserStatus } from "../types/user";

import { UserRole } from "../../../types/roles";
import { RolePermissions } from "../../../types/rolePermissions";

export const users: User[] = [
  {
    id: 1,
    employeeNo: "EMP-0001",
    username: "admin",
    fullName: "مدير النظام",
    email: "admin@oscaromms.com",
    phone: "0500000001",

    role: UserRole.Admin,
    permissions: RolePermissions[UserRole.Admin],

    status: UserStatus.Active,

    department: "الإدارة",
    jobTitle: "مدير النظام",

    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  {
    id: 2,
    employeeNo: "EMP-0002",
    username: "factory.manager",
    fullName: "مدير المصنع",
    email: "manager@oscaromms.com",
    phone: "0500000002",

    role: UserRole.FactoryManager,
    permissions:
      RolePermissions[UserRole.FactoryManager],

    status: UserStatus.Active,

    department: "الإدارة",
    jobTitle: "مدير المصنع",

    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  {
    id: 3,
    employeeNo: "EMP-0003",
    username: "maintenance",
    fullName: "مدير الصيانة",
    email: "maintenance@oscaromms.com",
    phone: "0500000003",

    role: UserRole.MaintenanceManager,
    permissions:
      RolePermissions[
        UserRole.MaintenanceManager
      ],

    status: UserStatus.Active,

    department: "الصيانة",
    jobTitle: "مدير الصيانة",

    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  {
    id: 4,
    employeeNo: "EMP-0004",
    username: "supervisor",
    fullName: "مشرف الصيانة",
    email: "supervisor@oscaromms.com",
    phone: "0500000004",

    role: UserRole.Supervisor,
    permissions:
      RolePermissions[UserRole.Supervisor],

    status: UserStatus.Active,

    department: "الصيانة",
    jobTitle: "مشرف",

    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  {
    id: 5,
    employeeNo: "EMP-0005",
    username: "technician",
    fullName: "فني صيانة",
    email: "tech@oscaromms.com",
    phone: "0500000005",

    role: UserRole.Technician,
    permissions:
      RolePermissions[UserRole.Technician],

    status: UserStatus.Active,

    department: "الصيانة",
    jobTitle: "فني",

    lastLogin: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  {
    id: 6,
    employeeNo: "EMP-0006",
    username: "viewer",
    fullName: "مستخدم للعرض",
    email: "viewer@oscaromms.com",
    phone: "0500000006",

    role: UserRole.Viewer,
    permissions:
      RolePermissions[UserRole.Viewer],

    status: UserStatus.Inactive,

    department: "الإدارة",
    jobTitle: "مستخدم",

    lastLogin: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];