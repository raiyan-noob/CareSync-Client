"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { AmbientBackground } from "@/components/common/MotionPrimitives";

export default function DashboardShell({ role, title, subtitle, navItems, children }) {
  const pathname = usePathname();

  return (
    <ProtectedRoute allowedRoles={Array.isArray(role) ? role : [role]}>
      <div className="relative overflow-hidden min-h-[75vh]">
        <AmbientBackground variant="page" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar */}
            <aside className="lg:col-span-3">
              <div className="glass-surface border border-base-300 rounded-2xl p-4 shadow-md sticky top-24">
                <div className="pb-4 mb-3 border-b border-base-200">
                  <h2 className="text-lg font-bold text-base-content">{title}</h2>
                  <p className="text-xs text-base-content/60 mt-0.5">{subtitle}</p>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "text-white font-semibold"
                            : "text-base-content/80 hover:bg-base-200"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="dashboard-active-tab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 shadow-sm -z-10"
                          />
                        )}
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main Dashboard Area with smooth page entry */}
            <motion.section
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="lg:col-span-9 min-w-0"
            >
              {children}
            </motion.section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
