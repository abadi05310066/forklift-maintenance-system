export const UserRole = {
  Admin: "Admin",
  FactoryManager: "FactoryManager",
  MaintenanceManager: "MaintenanceManager",
  Supervisor: "Supervisor",
  Technician: "Technician",
  Viewer: "Viewer",
} as const;

export type UserRole =
  (typeof UserRole)[keyof typeof UserRole];