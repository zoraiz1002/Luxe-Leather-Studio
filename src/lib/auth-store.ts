// src/lib/auth-store.ts

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "./supabase";

export interface MockUser {
  id: string;
  email: string;
  name: string;
  role: "customer" | "admin";
}

interface AuthState {
  user: MockUser | null;

  signIn: (
    email: string,
    password: string
  ) => Promise<void>;

  signUp: (
    email: string,
    password: string,
    name: string
  ) => Promise<void>;

  signOut: () => Promise<void>;

  loadUser: () => Promise<void>;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,

      // =========================================
      // LOAD USER FROM SESSION
      // =========================================

      loadUser: async () => {
        try {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (!session?.user) {
            set({ user: null });
            return;
          }

          const user = session.user;

          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();

          set({
            user: {
              id: user.id,
              email: user.email || "",
              name: profile?.full_name || "",
              role: profile?.is_admin ? "admin" : "customer",
            },
          });
        } catch (err) {
          console.error("loadUser error:", err);
        }
      },

      // =========================================
      // SIGN IN
      // =========================================

      signIn: async (email, password) => {
        try {
          const { data, error } =
            await supabase.auth.signInWithPassword({
              email,
              password,
            });

          if (error) {
            throw error;
          }

          if (!data.user) {
            throw new Error("No user returned");
          }

          const user = data.user;

          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();

          set({
            user: {
              id: user.id,
              email: user.email || "",
              name: profile?.full_name || "",
              role: profile?.is_admin ? "admin" : "customer",
            },
          });
        } catch (err) {
          console.error("signIn error:", err);
          throw err;
        }
      },

      // =========================================
      // SIGN UP
      // =========================================

      signUp: async (email, password, name) => {
        try {
          const { error } = await supabase.auth.signUp({
            email,
            password,

            options: {
              data: {
                full_name: name,
              },
            },
          });

          if (error) {
            throw error;
          }
        } catch (err) {
          console.error("signUp error:", err);
          throw err;
        }
      },

      // =========================================
      // SIGN OUT
      // =========================================

      signOut: async () => {
        try {
          const { error } = await supabase.auth.signOut();

          if (error) {
            throw error;
          }

          set({
            user: null,
          });
        } catch (err) {
          console.error("signOut error:", err);
          throw err;
        }
      },
    }),
    {
      name: "maison-cuir-auth",
    }
  )
);

// =========================================
// CURRENCY FORMATTER
// =========================================

export const fmt = (n: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(n);