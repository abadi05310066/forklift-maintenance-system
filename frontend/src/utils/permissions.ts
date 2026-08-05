import type { Permission } from "../types/permissions";

export function hasPermission(
  userPermissions: string[],
  permission: Permission
) {
  return userPermissions.includes(permission);
}