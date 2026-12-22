"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DollarSign, Users, CalendarCheck, ShieldAlert, ArrowRight } from "lucide-react";
import AdminLayout from "@/components/dashboard/admin/AdminLayout";
import { apiRequest } from "@/lib/api";

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/analytics/admin")
      .then((res) => setAnalytics(res))
      .finally(() => setLoading(false));
  }, []);

  const summary = analytics?.summary || {};
  const pendingDoctors =
    (analytics?.doctorStats || []).find((d) => d.status === "pending")?.count || 0;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-slate-900 to-teal-900 text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">CareSync Platform Administration</h1>
            <p className="text-sm text-slate-300 mt-1">
              Monitor doctor verifications, platform revenue, specialties, and Stripe transactions.
            </p>
          </div>
          <Link
            href="/dashboard/admin/doctors"
            className="btn btn-sm bg-teal-500 hover:bg-teal-400 text-slate-950 border-none rounded-xl font-bold gap-1.5"
          >
            Review Doctors ({pendingDoctors} Pending) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
            {/* Platform KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-emerald-600 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Platform Revenue</span>
                  <DollarSign className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">${summary.totalRevenue || 0}</p>
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-teal-600 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Total Users</span>
                  <Users className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">{summary.totalUsers || 0}</p>
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-sky-600 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Active Bookings</span>
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">{summary.activeAppointments || 0}</p>
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-amber-500 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Pending Doctors</span>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">{pendingDoctors}</p>
              </div>
            </div>

            {/* Top Specialties */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="font-bold text-lg">Top Performing Medical Specialties</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(analytics?.topSpecialties || []).map((spec) => (
                  <div
                    key={spec.department}
                    className="p-4 rounded-2xl bg-base-200/60 border border-base-300"
                  >
                    <p className="font-bold text-sm">{spec.department}</p>
                    <p className="text-xs text-base-content/70 mt-1">
                      {spec.bookings} consultation{spec.bookings === 1 ? "" : "s"}
                    </p>
                    <p className="text-lg font-extrabold text-teal-600 mt-1">${spec.revenue}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
