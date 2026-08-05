import type { UserRole } from "./roles";
import type { Permission } from "./permissions";

export interface User {
  id: number;

  name: string;

  email: string;

  role: UserRole;

  permissions: Permission[];
}

export interface AuthState {
  isAuthenticated: boolean;

  user: User | null;

  loading: boolean;

  error: string | null;

  login: (
    username: string,
    password: string
  ) => Promise<void>;

  logout: () => void;

  hasPermission: (
    permission: Permission
  ) => boolean;
}