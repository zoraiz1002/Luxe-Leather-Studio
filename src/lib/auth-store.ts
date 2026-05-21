// Placeholder auth store — UI-ready for Supabase Auth.
// Replace `signIn` / `signUp` / `signOut` with supabase.auth equivalents.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from './supabase'

export interface MockUser {
  id: string;
  email: string;
  name: string;
  role: "customer" | "admin";
}

interface AuthState {
  user: MockUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: async (email) => {
        // TODO: replace with `supabase.auth.signInWithPassword`
        await new Promise((r) => setTimeout(r, 400));
        const isAdmin = email.toLowerCase().startsWith("admin");
        set({
          user: {
            id: crypto.randomUUID(),
            email,
            name: email.split("@")[0],
            role: isAdmin ? "admin" : "customer",
          },
        });
      },
      signUp: async (email, _password, name) => {
        await new Promise((r) => setTimeout(r, 400));
        set({ user: { id: crypto.randomUUID(), email, name, role: "customer" } });
      },
      signOut: () => set({ user: null }),
    }),
    { name: "maison-cuir-auth" },
  ),
);

export const fmt = (n: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n);
