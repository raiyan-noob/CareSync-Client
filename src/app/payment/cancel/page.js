"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Ban, ArrowRight } from "lucide-react";
import { apiRequest } from "@/lib/api";

function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("appointment_id");

  useEffect(() => {
    if (appointmentId) {
      apiRequest("/payments/mark-status", {
        method: "POST",
        body: { appointmentId, status: "Cancelled" },
      }).catch(() => {});
    }
  }, [appointmentId]);

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <div className="bg-base-100 border border-base-300 rounded-3xl p-8 text-center shadow-sm space-y-5">
        <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
          <Ban className="w-9 h-9" />
        </div>
        <h1 className="text-2xl font-extrabold">Payment Cancelled</h1>
        <p className="text-sm text-base-content/70">
          You cancelled the Stripe checkout session. Your appointment remains pending until paid or
          cancelled from your Patient Dashboard.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link href="/specialists" className="btn btn-outline rounded-xl">
            Back to Specialists
          </Link>
          <Link
            href="/dashboard/patient/appointments"
            className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-1.5"
          >
            My Appointments <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={null}>
      <PaymentCancelContent />
    </Suspense>
  );
}
