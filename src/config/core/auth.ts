import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IUser } from "../../Auth/domain/entities/user.types";

interface TogetherState {
  accessToken: string | null;
  user: IUser | null;
  setToken: (token: string) => void;
  setUser: (user: IUser) => void;
  clearAuth: () => void;
  refreshToken: string | null;
setRefreshToken: (token: string) => void;
}

export const useTogetherStore = create<TogetherState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null, 
      refreshToken: null,

     setRefreshToken: (token) => set({ refreshToken: token }),

      setToken: (token) => set({ accessToken: token }),

      setUser: (user) => set({ user }),

      clearAuth: () =>
        set({
          accessToken: null,
          user: null
        })
    }),
    {
      name: "ngfokey"
    }
  )
);