"use client";

import { useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import AdminLayout from "@/components/dashboard/admin/AdminLayout";
import { apiRequest } from "@/lib/api";

export default function AdminAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/analytics/admin")
      .then((res) => setData(res))
      .finally(() => setLoading(false));
  }, []);

  const monthly = data?.monthlyRevenue || [];
  const maxRev = Math.max(1, ...monthly.map((m) => m.revenue || 0));

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-teal-600" />
            Platform Revenue & Booking Analytics
          </h1>
          <p className="text-sm text-base-content/70">
            Real-time MongoDB aggregation metrics across all departments, users, and payments.
          </p>
        </div>

        {loading ? (
          <div className="skeleton h-64 rounded-2xl" />
        ) : (
          <div className="space-y-6">
            {/* Monthly Revenue Bar Chart */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="font-bold text-lg">Monthly Platform Revenue</h2>
              {monthly.length === 0 ? (
                <p className="text-sm text-base-content/60">No paid transactions yet.</p>
              ) : (
                <div className="space-y-3">
                  {monthly.map((m) => {
                    const pct = Math.max(10, Math.round((m.revenue / maxRev) * 100));
                    return (
                      <div key={m.month} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{m.month || "Current"}</span>
                          <span>
                            {m.transactions} paid •{" "}
                            <span className="text-teal-600">৳{Number(m.revenue || 0).toLocaleString()}</span>
                          </span>
                        </div>
                        <div className="w-full bg-base-200 rounded-full h-3 overflow-hidden">
                          <div
                            className="bg-emerald-600 h-full rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Users & Appointments Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-3">
                <h2 className="font-bold text-base">Users by Role</h2>
                {(data?.usersByRole || []).map((item) => (
                  <div
                    key={item.role}
                    className="flex items-center justify-between text-sm py-2 border-b border-base-200 last:border-none"
                  >
                    <span className="capitalize font-medium">{item.role}</span>
                    <span className="font-extrabold text-teal-600">{item.count}</span>
                  </div>
                ))}
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-3">
                <h2 className="font-bold text-base">Appointments by Status</h2>
                {(data?.appointmentsByStatus || []).map((item) => (
                  <div
                    key={item.status}
                    className="flex items-center justify-between text-sm py-2 border-b border-base-200 last:border-none"
                  >
                    <span className="font-medium">{item.status}</span>
                    <span className="font-extrabold text-teal-600">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
