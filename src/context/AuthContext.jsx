"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest, getStoredToken, setStoredToken } from "@/lib/api";
import { authClient, useSession } from "@/lib/auth-client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data: betterAuthSession, isPending: betterAuthLoading } = useSession();

  const [user, setUser] = useState(null);
  const [doctorProfile, setDoctorProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on page reload (supports both Express JWT & BetterAuth OAuth session)
  useEffect(() => {
    let active = true;

    async function hydrateAuth() {
      try {
        const storedToken = getStoredToken();

        // 1. If we already have a stored JWT, verify it with /api/auth/me
        if (storedToken) {
          try {
            const data = await apiRequest("/auth/me", { token: storedToken });
            if (active && data.user) {
              setUser(data.user);
              setDoctorProfile(data.doctorProfile || null);
              setLoading(false);
              return;
            }
          } catch {
            setStoredToken(null);
          }
        }

        // 2. If BetterAuth has an active session (e.g. after Google OAuth redirect), sync with Express JWT
        if (betterAuthSession?.user?.email) {
          const synced = await apiRequest("/auth/sync", {
            method: "POST",
            body: {
              email: betterAuthSession.user.email,
              name: betterAuthSession.user.name,
              avatar: betterAuthSession.user.image || "",
              role: betterAuthSession.user.role || "patient",
              authProvider: "better-auth",
            },
          });

          if (active && synced.token) {
            setStoredToken(synced.token);
            setUser(synced.user);
            if (synced.user?.role === "operator") {
              const me = await apiRequest("/auth/me", { token: synced.token }).catch(() => null);
              if (active && me?.doctorProfile) setDoctorProfile(me.doctorProfile);
            }
          }
        }
      } catch (error) {
        console.error("Auth hydration error:", error);
      } finally {
        if (active && !betterAuthLoading) {
          setLoading(false);
        }
      }
    }

    if (!betterAuthLoading) {
      hydrateAuth();
    }

    return () => {
      active = false;
    };
  }, [betterAuthSession, betterAuthLoading]);

  async function refreshUser() {
    const token = getStoredToken();
    if (!token) return null;
    try {
      const data = await apiRequest("/auth/me", { token });
      setUser(data.user);
      setDoctorProfile(data.doctorProfile || null);
      return data.user;
    } catch {
      return null;
    }
  }

  /**
   * Email & Password Login (works seamlessly with both Express users & BetterAuth)
   */
  async function loginWithEmail(email, password) {
    // 1. Try Express JWT login directly (covers seeded Admin/Doctor/Patient + registered users)
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      setStoredToken(data.token);
      setUser(data.user);
      if (data.user.role === "operator") {
        const me = await apiRequest("/auth/me", { token: data.token }).catch(() => null);
        setDoctorProfile(me?.doctorProfile || null);
      }
      return data.user;
    } catch (expressErr) {
      // 2. Fallback to BetterAuth email/password sign-in if account was created via BetterAuth
      const res = await authClient.signIn.email({ email, password });
      if (res?.error) {
        throw new Error(expressErr.message || res.error.message || "Invalid email or password.");
      }

      const synced = await apiRequest("/auth/sync", {
        method: "POST",
        body: {
          email: res.data?.user?.email || email,
          name: res.data?.user?.name || email.split("@")[0],
          avatar: res.data?.user?.image || "",
          role: res.data?.user?.role || "patient",
        },
      });
      setStoredToken(synced.token);
      setUser(synced.user);
      return synced.user;
    }
  }

  /**
   * Registration with Name, Email, Password, Role, and optional Avatar URL
   */
  async function registerAccount({ name, email, password, role, avatar }) {
    const data = await apiRequest("/auth/register", {
      method: "POST",
      body: { name, email, password, role, avatar },
    });

    // Also register in BetterAuth silently so BetterAuth session stays in sync
    authClient.signUp
      .email({
        email,
        password,
        name,
        image: avatar || undefined,
      })
      .catch(() => {});

    setStoredToken(data.token);
    setUser(data.user);

    if (data.user.role === "operator") {
      const me = await apiRequest("/auth/me", { token: data.token }).catch(() => null);
      setDoctorProfile(me?.doctorProfile || null);
    }

    return data.user;
  }

  /**
   * Google OAuth Login via BetterAuth
   */
  async function loginWithGoogle() {
    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (res?.error) {
        toast.error(res.error.message || "Google sign-in failed. Please try again.");
        return;
      }

      if (res?.data?.url) {
        window.location.href = res.data.url;
      }
    } catch (error) {
      console.error("Google sign-in error:", error);
      toast.error(error?.message || "Could not connect to Google sign-in.");
    }
  }

  /**
   * Logout clears both Express JWT and BetterAuth session
   */
  async function logout() {
    setStoredToken(null);
    setUser(null);
    setDoctorProfile(null);
    try {
      await authClient.signOut();
    } catch {
      // Ignore if no BetterAuth cookie existed
    }
    toast.success("You have been logged out safely.");
  }

  /**
   * Toggle saved specialist in wishlist (Optional Distinction)
   */
  async function toggleSavedDoctor(doctorId) {
    if (!user) {
      toast.error("Please log in as a patient to save specialists.");
      return null;
    }
    const data = await apiRequest(`/users/wishlist/${doctorId}`, { method: "POST" });
    setUser((prev) => (prev ? { ...prev, savedDoctors: data.savedDoctors } : prev));
    toast.success(data.message);
    return data.saved;
  }

  const savedDoctorIds = (user?.savedDoctors || []).map((item) =>
    typeof item === "string" ? item : item._id
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        doctorProfile,
        loading,
        isAuthenticated: Boolean(user),
        savedDoctorIds,
        loginWithEmail,
        registerAccount,
        loginWithGoogle,
        logout,
        refreshUser,
        toggleSavedDoctor,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
