"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, Clock, CreditCard, Sparkles, ArrowRight } from "lucide-react";
import PatientLayout from "@/components/dashboard/patient/PatientLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function PatientDashboardPage() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([apiRequest("/appointments/my"), apiRequest("/payments/my")])
      .then(([apptRes, payRes]) => {
        setAppointments(apptRes.appointments || []);
        setPayments(payRes.payments || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const upcomingCount = appointments.filter((a) =>
    ["Pending", "Confirmed", "In-Progress"].includes(a.status)
  ).length;
  const completedCount = appointments.filter((a) => a.status === "Completed").length;
  const totalSpent = payments
    .filter((p) => p.status === "Paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <PatientLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-teal-700 to-emerald-700 text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">Welcome back, {user?.name}</h1>
            <p className="text-sm text-teal-100 mt-1">
              Track upcoming consultations, access digital prescriptions, and download PDF receipts.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/ai-assistant"
              className="btn btn-sm bg-white/15 hover:bg-white/25 text-white border-none rounded-xl gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" /> AI Triage
            </Link>
            <Link
              href="/specialists"
              className="btn btn-sm bg-white text-teal-800 hover:bg-teal-50 border-none rounded-xl font-bold"
            >
              Book Specialist
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-teal-600 mb-2">
              <span className="text-xs font-semibold text-base-content/60">Upcoming Visits</span>
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-3xl font-extrabold">{upcomingCount}</p>
          </div>

          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-emerald-600 mb-2">
              <span className="text-xs font-semibold text-base-content/60">Completed Visits</span>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-3xl font-extrabold">{completedCount}</p>
          </div>

          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-sky-600 mb-2">
              <span className="text-xs font-semibold text-base-content/60">Total Paid</span>
              <CreditCard className="w-5 h-5" />
            </div>
            <p className="text-3xl font-extrabold">৳{Math.round(totalSpent).toLocaleString()}</p>
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-teal-600" />
              Recent Appointments
            </h2>
            <Link
              href="/dashboard/patient/appointments"
              className="text-xs font-semibold text-teal-600 hover:underline inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="skeleton h-32 rounded-xl" />
          ) : appointments.length === 0 ? (
            <p className="text-sm text-base-content/60">
              You have not booked any consultations yet.
            </p>
          ) : (
            <div className="space-y-3">
              {appointments.slice(0, 4).map((appt) => (
                <div
                  key={appt._id}
                  className="p-4 rounded-2xl bg-base-200/50 border border-base-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-sm">{appt.doctorName}</p>
                    <p className="text-xs text-base-content/70">
                      {appt.doctorDepartment} • {appt.date} ({appt.startTime} – {appt.endTime}) •{" "}
                      {appt.mode}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={appt.status} />
                    <StatusBadge status={appt.paymentStatus} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PatientLayout>
  );
}
