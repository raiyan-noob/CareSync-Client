"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Download, CalendarCheck, AlertCircle } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { downloadConsultationInvoice } from "@/utils/invoicePdf";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const appointmentId = searchParams.get("appointment_id");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setError("Missing Stripe session ID.");
      setLoading(false);
      return;
    }

    apiRequest("/payments/verify-session", {
      method: "POST",
      body: { sessionId, appointmentId },
    })
      .then((res) => setResult(res))
      .catch((err) => setError(err.message || "Could not verify payment."))
      .finally(() => setLoading(false));
  }, [sessionId, appointmentId]);

  if (loading) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center gap-3 px-4">
        <span className="loading loading-spinner loading-lg text-teal-600" />
        <p className="text-sm font-medium">Confirming your Stripe payment and booking slot...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-14 h-14 text-rose-500 mx-auto" />
        <h1 className="text-2xl font-extrabold">Verification Issue</h1>
        <p className="text-sm text-base-content/70">{error}</p>
        <Link
          href="/dashboard/patient/appointments"
          className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl"
        >
          Check My Appointments
        </Link>
      </div>
    );
  }

  const { payment, appointment } = result || {};

  return (
    <div className="max-w-xl mx-auto px-4 py-14">
      <div className="bg-base-100 border border-base-300 rounded-3xl p-8 shadow-lg text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold">Payment Confirmed!</h1>
          <p className="text-sm text-base-content/70">
            Your consultation slot is locked and confirmed with your specialist.
          </p>
        </div>

        {appointment && (
          <div className="bg-base-200/70 rounded-2xl p-5 text-left text-sm space-y-2 border border-base-300">
            <div className="flex justify-between">
              <span className="text-base-content/60">Booking Reference</span>
              <span className="font-bold text-teal-600">{appointment.bookingReference}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-base-content/60">Specialist</span>
              <span className="font-semibold">{appointment.doctorName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-base-content/60">Date & Time</span>
              <span className="font-semibold">
                {appointment.date} • {appointment.startTime} - {appointment.endTime}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-base-content/60">Transaction ID</span>
              <span className="font-mono text-xs">{payment?.transactionId}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-base-300">
              <span className="font-bold">Amount Paid</span>
              <span className="font-extrabold text-emerald-600">${appointment.fee} USD</span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {payment && (
            <button
              type="button"
              onClick={() => downloadConsultationInvoice(payment)}
              className="btn btn-outline rounded-xl gap-2"
            >
              <Download className="w-4 h-4" /> Download PDF Invoice
            </button>
          )}
          <Link
            href="/dashboard/patient/appointments"
            className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-2"
          >
            <CalendarCheck className="w-4 h-4" /> Go to My Appointments
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-teal-600" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
