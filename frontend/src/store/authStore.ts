import { create } from "zustand";

import { login as loginService } from "../services/auth.service";
import type { Permission } from "../types/permissions";
import type { AuthState } from "../types/auth";

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: !!localStorage.getItem("token"),

  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null,

  loading: false,

  error: null,

  login: async (
    username: string,
    password: string
  ) => {
    try {
      set({
        loading: true,
        error: null,
      });

      const response = await loginService(
        username,
        password
      );

      localStorage.setItem(
        "token",
        response.accessToken
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.user)
      );

      set({
        isAuthenticated: true,
        user: response.user,
        loading: false,
        error: null,
      });
    } catch (error: any) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      set({
        isAuthenticated: false,
        user: null,
        loading: false,
        error:
          error?.response?.data?.message ??
          "اسم المستخدم أو كلمة المرور غير صحيحة.",
      });

      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null,
    });
  },

  hasPermission: (permission: Permission) => {
    const user = get().user;

    if (!user) {
      return false;
    }

    return (
      user.permissions?.includes(permission) ??
      false
    );
  },
}));