"use client";

import { useEffect, useState } from "react";
import { Download, Receipt } from "lucide-react";
import PatientLayout from "@/components/dashboard/patient/PatientLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";
import { downloadConsultationInvoice } from "@/utils/invoicePdf";

export default function PatientPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/payments/my")
      .then((res) => setPayments(res.payments || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Receipt className="w-6 h-6 text-teal-600" />
            Payment History & PDF Invoices
          </h1>
          <p className="text-sm text-base-content/70">
            Review all Stripe consultation transactions and download verified PDF payment receipts.
          </p>
        </div>

        <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-8 text-center">
              <span className="loading loading-spinner text-teal-600" />
            </div>
          ) : payments.length === 0 ? (
            <div className="p-10 text-center text-sm text-base-content/60">
              No payment records yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra text-sm">
                <thead>
                  <tr>
                    <th>Ref / Transaction</th>
                    <th>Specialist</th>
                    <th>Visit Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th className="text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((pay) => (
                    <tr key={pay._id}>
                      <td>
                        <div className="font-bold text-xs text-teal-600">{pay.bookingReference}</div>
                        <div className="font-mono text-[11px] text-base-content/60 truncate max-w-[160px]">
                          {pay.transactionId}
                        </div>
                      </td>
                      <td>
                        <div className="font-semibold">{pay.doctorName}</div>
                        <div className="text-xs text-base-content/60">{pay.doctorDepartment}</div>
                      </td>
                      <td className="text-xs">
                        <div>{pay.appointmentDate}</div>
                        <div className="text-base-content/60">{pay.appointmentTime}</div>
                      </td>
                      <td className="font-bold">
                        ${Number(pay.amount).toFixed(2)} {pay.currency}
                      </td>
                      <td>
                        <StatusBadge status={pay.status} />
                      </td>
                      <td className="text-right">
                        {pay.status === "Paid" ? (
                          <button
                            type="button"
                            onClick={() => downloadConsultationInvoice(pay)}
                            className="btn btn-xs bg-teal-600 hover:bg-teal-700 text-white border-none rounded-lg gap-1"
                          >
                            <Download className="w-3.5 h-3.5" /> PDF Invoice
                          </button>
                        ) : (
                          <span className="text-xs text-base-content/50">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PatientLayout>
  );
}
