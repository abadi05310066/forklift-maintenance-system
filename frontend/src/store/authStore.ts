import { create } from "zustand";

import { login as loginService } from "../services/auth.service";

import type { AuthState, User } from "../types/auth";

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: !!localStorage.getItem("token"),

  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null,

  loading: false,

  error: null,

  login: async (username: string, password: string) => {
    try {
      set({
        loading: true,
        error: null,
      });

      const response = await loginService(username, password);

      localStorage.setItem("token", response.accessToken);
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
}));