import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuthStore } from "../../store/authStore";
import type { Permission } from "../../types/permissions";

type Props = {
  permission: Permission;
  children: ReactNode;
};

export default function PermissionRoute({
  permission,
  children,
}: Props) {
  const hasPermission = useAuthStore(
    (state) => state.hasPermission
  );

  if (!hasPermission(permission)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}