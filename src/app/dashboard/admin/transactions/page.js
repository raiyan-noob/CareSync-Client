"use client";

import { useEffect, useState } from "react";
import { Receipt } from "lucide-react";
import AdminLayout from "@/components/dashboard/admin/AdminLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/admin/transactions")
      .then((res) => setTransactions(res.transactions || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Receipt className="w-6 h-6 text-teal-600" />
            Platform Transaction Audit
          </h1>
          <p className="text-sm text-base-content/70">
            Monitor all Stripe consultation payments, booking references, and settlement statuses.
          </p>
        </div>

        <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-8 text-center">
              <span className="loading loading-spinner text-teal-600" />
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-10 text-center text-sm text-base-content/60">
              No payment transactions recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra text-sm">
                <thead>
                  <tr>
                    <th>Booking Ref / Txn</th>
                    <th>Patient</th>
                    <th>Specialist</th>
                    <th>Amount</th>
                    <th>Gateway</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn) => (
                    <tr key={txn._id}>
                      <td>
                        <div className="font-bold text-xs text-teal-600">{txn.bookingReference}</div>
                        <div className="font-mono text-[11px] text-base-content/60 truncate max-w-[160px]">
                          {txn.transactionId}
                        </div>
                      </td>
                      <td>
                        <div className="font-semibold text-xs">{txn.patientName}</div>
                        <div className="text-[11px] text-base-content/60">{txn.patientEmail}</div>
                      </td>
                      <td>
                        <div className="font-semibold text-xs">{txn.doctorName}</div>
                        <div className="text-[11px] text-base-content/60">{txn.doctorDepartment}</div>
                      </td>
                      <td className="font-bold">${Number(txn.amount).toFixed(2)}</td>
                      <td className="text-xs">{txn.gateway}</td>
                      <td>
                        <StatusBadge status={txn.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
