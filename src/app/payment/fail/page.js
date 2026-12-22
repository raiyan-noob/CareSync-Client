"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { XCircle, ArrowRight } from "lucide-react";
import { apiRequest } from "@/lib/api";

function PaymentFailContent() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("appointment_id");

  useEffect(() => {
    if (appointmentId) {
      apiRequest("/payments/mark-status", {
        method: "POST",
        body: { appointmentId, status: "Failed" },
      }).catch(() => {});
    }
  }, [appointmentId]);

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <div className="bg-base-100 border border-base-300 rounded-3xl p-8 text-center shadow-sm space-y-5">
        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <XCircle className="w-9 h-9" />
        </div>
        <h1 className="text-2xl font-extrabold">Payment Failed</h1>
        <p className="text-sm text-base-content/70">
          Your payment could not be processed. No charges were completed — you can retry payment
          from your appointments dashboard.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link href="/specialists" className="btn btn-outline rounded-xl">
            Browse Specialists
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

export default function PaymentFailPage() {
  return (
    <Suspense fallback={null}>
      <PaymentFailContent />
    </Suspense>
  );
}
