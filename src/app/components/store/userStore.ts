import { create } from "zustand";

type User = {
  id: string | number;
  nome: string;
  avatar_url: string | null;
};

type UserState = {
  user: User | null;
  setUser: (userData: User) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null, // estado inicial
  setUser: (userData) => set({ user: userData }),
  clearUser: () => set({ user: null }),
}));
