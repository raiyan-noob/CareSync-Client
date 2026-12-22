"use client";

import {
  LayoutDashboard,
  ShieldCheck,
  Users,
  Stethoscope,
  Receipt,
  BarChart3,
} from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";

const ADMIN_NAV = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/doctors", label: "Doctor Verification", icon: ShieldCheck },
  { href: "/dashboard/admin/users", label: "User Roles", icon: Users },
  { href: "/dashboard/admin/departments", label: "Departments", icon: Stethoscope },
  { href: "/dashboard/admin/transactions", label: "Transaction Audit", icon: Receipt },
  { href: "/dashboard/admin/analytics", label: "Revenue Analytics", icon: BarChart3 },
];

export default function AdminLayout({ children }) {
  return (
    <DashboardShell
      role="admin"
      title="Admin Control"
      subtitle="Verification, users & audit"
      navItems={ADMIN_NAV}
    >
      {children}
    </DashboardShell>
  );
}
