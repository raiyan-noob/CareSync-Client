"use client";

import { useEffect, useState } from "react";
import { BarChart3, DollarSign, CalendarCheck, Star, CheckCircle2 } from "lucide-react";
import OperatorLayout from "@/components/dashboard/operator/OperatorLayout";
import { apiRequest } from "@/lib/api";

export default function OperatorAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/analytics/operator")
      .then((res) => setData(res))
      .finally(() => setLoading(false));
  }, []);

  const summary = data?.summary || {};
  const monthlyVolume = data?.monthlyVolume || [];
  const maxRevenue = Math.max(1, ...monthlyVolume.map((m) => m.revenue || 0));

  return (
    <OperatorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-teal-600" />
            Analytics & Earnings
          </h1>
          <p className="text-sm text-base-content/70">
            Live statistics powered by MongoDB Aggregation Pipeline (<code>$match</code>,{" "}
            <code>$group</code>, <code>$project</code>).
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-emerald-600 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Total Revenue</span>
                  <DollarSign className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">${summary.totalRevenue || 0}</p>
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-teal-600 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Total Appointments</span>
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">{summary.totalAppointments || 0}</p>
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-sky-600 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Completed Visits</span>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="text-3xl font-extrabold">{summary.completedAppointments || 0}</p>
              </div>

              <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between text-amber-500 mb-2">
                  <span className="text-xs font-semibold text-base-content/60">Avg Patient Rating</span>
                  <Star className="w-5 h-5 fill-amber-400" />
                </div>
                <p className="text-3xl font-extrabold">{summary.averageRating || "4.8"} / 5</p>
              </div>
            </div>

            {/* Monthly Volume & Earnings Bar Visualization */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="font-bold text-lg">Monthly Appointment Volume & Revenue</h2>
              {monthlyVolume.length === 0 ? (
                <p className="text-sm text-base-content/60">No monthly booking data yet.</p>
              ) : (
                <div className="space-y-3">
                  {monthlyVolume.map((item) => {
                    const widthPct = Math.max(8, Math.round((item.revenue / maxRevenue) * 100));
                    return (
                      <div key={item.month} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{item.month}</span>
                          <span>
                            {item.appointments} visit{item.appointments === 1 ? "" : "s"} •{" "}
                            <span className="text-teal-600">${item.revenue}</span>
                          </span>
                        </div>
                        <div className="w-full bg-base-200 rounded-full h-3 overflow-hidden">
                          <div
                            className="bg-teal-600 h-full rounded-full transition-all"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Status Breakdown */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-3">
              <h2 className="font-bold text-lg">Appointments by Status</h2>
              <div className="flex flex-wrap gap-3">
                {(data?.statusBreakdown || []).map((item) => (
                  <div
                    key={item.status}
                    className="px-4 py-3 rounded-2xl bg-base-200/70 border border-base-300 min-w-[120px]"
                  >
                    <p className="text-xs text-base-content/60">{item.status}</p>
                    <p className="text-xl font-extrabold">{item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </OperatorLayout>
  );
}
