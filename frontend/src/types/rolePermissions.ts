import { Permissions } from "./permissions";
import { UserRole } from "./roles";

export const RolePermissions: Record<
  UserRole,
  string[]
> = {
  [UserRole.Admin]: Object.values(Permissions),

  [UserRole.FactoryManager]: [
    Permissions.VIEW_DASHBOARD,

    Permissions.VIEW_FORKLIFTS,
    Permissions.ADD_FORKLIFT,
    Permissions.EDIT_FORKLIFT,
    Permissions.DELETE_FORKLIFT,

    Permissions.VIEW_MAINTENANCE,
    Permissions.ADD_MAINTENANCE,
    Permissions.EDIT_MAINTENANCE,
    Permissions.DELETE_MAINTENANCE,

    Permissions.VIEW_WORK_ORDERS,
    Permissions.CREATE_WORK_ORDER,
    Permissions.EDIT_WORK_ORDER,
    Permissions.CLOSE_WORK_ORDER,

    Permissions.VIEW_COSTS,

    Permissions.VIEW_REPORTS,
    Permissions.EXPORT_REPORTS,
  ],

  [UserRole.MaintenanceManager]: [
    Permissions.VIEW_DASHBOARD,

    Permissions.VIEW_FORKLIFTS,
    Permissions.EDIT_FORKLIFT,

    Permissions.VIEW_MAINTENANCE,
    Permissions.ADD_MAINTENANCE,
    Permissions.EDIT_MAINTENANCE,
    Permissions.DELETE_MAINTENANCE,

    Permissions.VIEW_WORK_ORDERS,
    Permissions.CREATE_WORK_ORDER,
    Permissions.EDIT_WORK_ORDER,
    Permissions.CLOSE_WORK_ORDER,

    Permissions.VIEW_REPORTS,
  ],

  [UserRole.Supervisor]: [
    Permissions.VIEW_DASHBOARD,

    Permissions.VIEW_FORKLIFTS,
    Permissions.EDIT_FORKLIFT,

    Permissions.VIEW_MAINTENANCE,
    Permissions.ADD_MAINTENANCE,
    Permissions.EDIT_MAINTENANCE,

    Permissions.VIEW_WORK_ORDERS,
    Permissions.CREATE_WORK_ORDER,

    Permissions.VIEW_REPORTS,
  ],

  [UserRole.Technician]: [
    Permissions.VIEW_DASHBOARD,

    Permissions.VIEW_FORKLIFTS,

    Permissions.VIEW_MAINTENANCE,
    Permissions.ADD_MAINTENANCE,

    Permissions.VIEW_WORK_ORDERS,
  ],

  [UserRole.Viewer]: [
    Permissions.VIEW_DASHBOARD,
    Permissions.VIEW_FORKLIFTS,
  ],
};