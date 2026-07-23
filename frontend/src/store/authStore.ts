import { create } from "zustand";
import type { AuthState, User } from "../types/auth";
import { UserRole } from "../types/roles";

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated:
    localStorage.getItem("authenticated") === "true",

  user: null,

  login: () => {
    const user: User = {
      id: 1,
      name: "Administrator",
      email: "admin@oscaromms.com",
      role: UserRole.Admin,
    };

    localStorage.setItem("authenticated", "true");

    set({
      isAuthenticated: true,
      user,
    });
  },

  logout: () => {
    localStorage.removeItem("authenticated");

    set({
      isAuthenticated: false,
      user: null,
    });
  },
}));