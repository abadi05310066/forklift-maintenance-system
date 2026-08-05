import { create } from "zustand";
import { users as mockUsers } from "../data/mockUsers";
import type { User } from "../types/user";

interface UserStore {
  users: User[];

  loadUsers: () => void;

  addUser: (user: User) => void;

  updateUser: (user: User) => void;

  deleteUser: (id: number) => void;

  getUserById: (id: number) => User | undefined;
}

export const useUserStore = create<UserStore>((set, get) => ({
  users: [],

  loadUsers: () => {
    set({
      users: mockUsers,
    });
  },

  addUser: (user) => {
    set((state) => ({
      users: [...state.users, user],
    }));
  },

  updateUser: (user) => {
    set((state) => ({
      users: state.users.map((u) =>
        u.id === user.id ? user : u
      ),
    }));
  },

  deleteUser: (id) => {
    set((state) => ({
      users: state.users.filter((u) => u.id !== id),
    }));
  },

  getUserById: (id) => {
    return get().users.find((u) => u.id === id);
  },
}));