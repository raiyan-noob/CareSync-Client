"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { CareSyncLoader } from "@/components/common/LoadingUI";

/**
 * Protects private routes and dashboards by role.
 * Persists authentication cleanly on page reloads without flashing errors.
 */
export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      const target =
        user.role === "admin"
          ? "/dashboard/admin"
          : user.role === "operator"
            ? "/dashboard/operator"
            : "/dashboard/patient";
      router.replace(target);
    }
  }, [user, loading, allowedRoles, router]);

  if (loading || !user) {
    return <CareSyncLoader label="Verifying your CareSync session..." fullScreen />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return null;
  }

  return children;
}
