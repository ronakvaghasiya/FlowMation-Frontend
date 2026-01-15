import { createContext, ReactNode, useContext, useMemo } from "react";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";
import { useToast } from "@/hooks/use-toast";

/* ================= TYPES ================= */

type JwtUser = {
  id: string;
  email?: string;
  name?: string;
};

type LoginData = {
  email: string;
  password: string;
};

type RegisterData = {
  name?: string;
  email: string;
  password: string;
};

type AuthContextType = {
  user: JwtUser | null;
  isLoading: boolean;
  error: Error | null;
  loginMutation: UseMutationResult<{ token: string }, Error, LoginData>;
  registerMutation: UseMutationResult<void, Error, RegisterData>;
  logoutMutation: UseMutationResult<void, Error, void>;
};

/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType | null>(null);

/* ================= PROVIDER ================= */

export function AuthProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:4000/api";

  /* 🔹 Read user from JWT (SYNC, SAFE) */
  const user = useMemo<JwtUser | null>(() => {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
      return jwtDecode<JwtUser>(token);
    } catch {
      localStorage.removeItem("token");
      return null;
    }
  }, []);

  /* 🔹 LOGIN */
  const loginMutation = useMutation({
    mutationFn: async (data: LoginData) => {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || "Login failed");
      }

      return json as { token: string };
    },

    onSuccess: ({ token }) => {
      localStorage.setItem("token", token);

      toast({
        title: "Login successful",
        description: "You have been successfully logged in.",
      });
    },

    onError: (error) => {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  /* 🔹 REGISTER */
  const registerMutation = useMutation({
    mutationFn: async (data: RegisterData) => {
      console.log("🚀 ~ AuthProvider ~ data:", data)
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || "Registration failed");
      }
    },

    onSuccess: () => {
      toast({
        title: "Registration successful",
        description: "Your account has been created successfully.",
      });
    },

    onError: (error) => {
      toast({
        title: "Registration failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  /* 🔹 LOGOUT */
  const logoutMutation = useMutation({
    mutationFn: async () => {
      localStorage.removeItem("token");
    },

    onSuccess: () => {
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      window.location.href = "/login";
    },
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading:
          loginMutation.isPending || registerMutation.isPending,
        error:
          loginMutation.error || registerMutation.error || null,
        loginMutation,
        registerMutation,
        logoutMutation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* ================= HOOK ================= */

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
