import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

// Frontend-only auth: persist a demo user in localStorage under the key `user`.
// This avoids any backend dependency and makes the app fully client-side.

export function useUser() {
  return useQuery({
    queryKey: ["/api/auth/me"],
    // Read from localStorage so the app works without a backend.
    queryFn: async () => {
      const userString = localStorage.getItem("user");
      if (!userString) return null;
      try {
        const user = JSON.parse(userString);
        return { data: user };
      } catch (e) {
        localStorage.removeItem("user");
        return null;
      }
    },
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();

  return useMutation({
    // Simple client-side login. Accepts credentials { email, password }.
    // For demo purposes, a single demo user is accepted.
    mutationFn: async (credentials: any) => {
      const demoUser = {
        id: "demo-user-1",
        email: "admin@example.com",
        name: "Demo Admin",
        role: "superadmin",
      };

      // Validate credentials locally
      if (
        credentials?.email === "admin@example.com" &&
        credentials?.password === "password123"
      ) {
        // persist user
        localStorage.setItem("user", JSON.stringify(demoUser));
        return { data: demoUser };
      }
      throw new Error("Invalid email or password");
    },
    onSuccess: (user: any) => {
      queryClient.setQueryData(["/api/auth/me"], user);
      toast({ title: "Welcome back!", description: `Logged in` });
      navigate("/");
    },
    onError: (error: Error) => {
      toast({ 
        variant: "destructive", 
        title: "Login failed", 
        description: error.message 
      });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async () => {
      // Remove persisted user
      localStorage.removeItem("user");
      return null;
    },
    onSuccess: () => {
      queryClient.setQueryData(["/api/auth/me"], null);
      navigate("/login", { replace: true });
      toast({ title: "Logged out", description: "See you next time!" });
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        if (res.status === 404) throw new Error("Email not found");
        throw new Error("Failed to send OTP");
      }
      return { data: await res.json() };
    },
  });
}

export function useVerifyOtp() {
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Invalid OTP");
      return { data: await res.json() };
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to reset password");
      return { data: await res.json() };
    },
  });
}
