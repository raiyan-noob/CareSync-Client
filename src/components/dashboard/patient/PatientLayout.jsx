"use client";

import { LayoutDashboard, CalendarCheck, Receipt, Heart } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";

const PATIENT_NAV = [
  { href: "/dashboard/patient", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/patient/appointments", label: "My Appointments", icon: CalendarCheck },
  { href: "/dashboard/patient/payments", label: "Payment History", icon: Receipt },
  { href: "/dashboard/patient/wishlist", label: "Saved Specialists", icon: Heart },
];

export default function PatientLayout({ children }) {
  return (
    <DashboardShell
      role={["patient", "admin"]}
      title="Patient Portal"
      subtitle="Manage consultations & invoices"
      navItems={PATIENT_NAV}
    >
      {children}
    </DashboardShell>
  );
}
