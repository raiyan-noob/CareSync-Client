"use client";

import { LayoutDashboard, CalendarPlus, Users, BarChart3 } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";

const OPERATOR_NAV = [
  { href: "/dashboard/operator", label: "Specialist Profile", icon: LayoutDashboard },
  { href: "/dashboard/operator/schedule", label: "Manage Schedule & Slots", icon: CalendarPlus },
  { href: "/dashboard/operator/patients", label: "My Patients Queue", icon: Users },
  { href: "/dashboard/operator/analytics", label: "Analytics & Earnings", icon: BarChart3 },
];

export default function OperatorLayout({ children }) {
  return (
    <DashboardShell
      role={["operator", "admin"]}
      title="Specialist Panel"
      subtitle="Schedule, queue & revenue"
      navItems={OPERATOR_NAV}
    >
      {children}
    </DashboardShell>
  );
}
