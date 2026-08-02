import type { UserRole } from "./roles";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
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
}