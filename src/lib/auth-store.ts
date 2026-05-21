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
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session?.user) {
          set({ user: null });
          return;
        }

        const user = session.user;

        const { data: profile, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) {
          console.error(error.message);
          return;
        }

        set({
          user: {
            id: user.id,
            email: user.email || "",
            name: profile?.full_name || "",
            role: profile?.is_admin ? "admin" : "customer",
          },
        });
      },

      // =========================================
      // SIGN IN
      // =========================================

      signIn: async (email, password) => {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (error) {
          throw new Error(error.message);
        }

        const user = data.user;

        const { data: profile, error: profileError } =
          await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();

        if (profileError) {
          throw new Error(profileError.message);
        }

        set({
          user: {
            id: user.id,
            email: user.email || "",
            name: profile?.full_name || "",
            role: profile?.is_admin ? "admin" : "customer",
          },
        });
      },

      // =========================================
      // SIGN UP
      // =========================================

      signUp: async (email, password, name) => {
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
          throw new Error(error.message);
        }
      },

      // =========================================
      // SIGN OUT
      // =========================================

      signOut: async () => {
        const { error } = await supabase.auth.signOut();

        if (error) {
          throw new Error(error.message);
        }

        set({
          user: null,
        });
      },
    }),

    {
      name: "maison-cuir-auth",
    }
  )
);

// =========================================
// PRICE FORMATTER
// =========================================

export const fmt = (n: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(n);