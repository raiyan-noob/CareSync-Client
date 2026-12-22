"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  BadgeCheck,
  FileImage,
  Ban,
  RotateCcw,
} from "lucide-react";
import AdminLayout from "@/components/dashboard/admin/AdminLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inspectDoc, setInspectDoc] = useState(null);

  async function loadDoctors() {
    try {
      const res = await apiRequest("/admin/doctors");
      setDoctors(res.doctors || []);
    } catch (error) {
      toast.error(error.message || "Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDoctors();
  }, []);

  async function updateDoctor(doctorId, payload, successMessage) {
    try {
      await apiRequest(`/admin/doctors/${doctorId}`, {
        method: "PATCH",
        body: payload,
      });
      toast.success(successMessage);
      loadDoctors();
    } catch (error) {
      toast.error(error.message || "Update failed.");
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-teal-600" />
            Doctor Verification & Management
          </h1>
          <p className="text-sm text-base-content/70">
            Inspect submitted medical licenses, approve or reject applications, toggle verified badges, and suspend/reactivate accounts.
          </p>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-32 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {doctors.map((doc) => (
              <div
                key={doc._id}
                className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-base-300 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-base">{doc.name}</h3>
                      <StatusBadge status={doc.approvalStatus} />
                      {doc.isVerified && (
                        <span className="badge badge-xs bg-teal-600 text-white border-none gap-0.5">
                          <BadgeCheck className="w-3 h-3" /> Verified
                        </span>
                      )}
                      {doc.isSuspended && (
                        <span className="badge badge-xs bg-rose-600 text-white border-none">
                          Suspended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-teal-600 font-semibold">
                      {doc.department} • {doc.clinicName} ({doc.location})
                    </p>
                    <p className="text-xs text-base-content/70">
                      License: <span className="font-mono font-semibold">{doc.licenseNumber}</span> •
                      Fee: ${doc.consultationFee} • {doc.email}
                    </p>
                  </div>
                </div>

                {/* Admin Actions */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectDoc(doc)}
                    className="btn btn-xs btn-outline rounded-lg gap-1"
                  >
                    <FileImage className="w-3.5 h-3.5" /> Inspect License
                  </button>

                  {doc.approvalStatus !== "approved" && (
                    <button
                      type="button"
                      onClick={() =>
                        updateDoctor(
                          doc._id,
                          { approvalStatus: "approved", isVerified: true },
                          `${doc.name} approved and verified!`
                        )
                      }
                      className="btn btn-xs bg-emerald-600 hover:bg-emerald-700 text-white border-none rounded-lg gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                  )}

                  {doc.approvalStatus !== "rejected" && (
                    <button
                      type="button"
                      onClick={() =>
                        updateDoctor(
                          doc._id,
                          { approvalStatus: "rejected", isVerified: false },
                          `${doc.name} marked as rejected.`
                        )
                      }
                      className="btn btn-xs btn-outline btn-error rounded-lg gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      updateDoctor(
                        doc._id,
                        { isVerified: !doc.isVerified },
                        doc.isVerified ? "Verification badge removed." : "Verification badge granted!"
                      )
                    }
                    className="btn btn-xs btn-outline rounded-lg gap-1"
                  >
                    <BadgeCheck className="w-3.5 h-3.5 text-teal-600" />
                    {doc.isVerified ? "Unverify" : "Verify Badge"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateDoctor(
                        doc._id,
                        { isSuspended: !doc.isSuspended },
                        doc.isSuspended ? "Doctor account reactivated." : "Doctor account suspended."
                      )
                    }
                    className={`btn btn-xs rounded-lg gap-1 ${
                      doc.isSuspended
                        ? "bg-teal-600 text-white border-none"
                        : "btn-ghost text-rose-600"
                    }`}
                  >
                    {doc.isSuspended ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" /> Reactivate
                      </>
                    ) : (
                      <>
                        <Ban className="w-3.5 h-3.5" /> Suspend
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* License Certificate Inspection Modal */}
        {inspectDoc && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-base-100 border border-base-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-base-200 pb-3">
                <div>
                  <h3 className="font-extrabold text-lg">Medical License Inspection</h3>
                  <p className="text-xs text-base-content/70">
                    {inspectDoc.name} • Reg: {inspectDoc.licenseNumber}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectDoc(null)}
                  className="btn btn-ghost btn-sm btn-circle"
                >
                  ✕
                </button>
              </div>

              {inspectDoc.licenseDocumentUrl ? (
                <img
                  src={inspectDoc.licenseDocumentUrl}
                  alt="Medical License Certificate"
                  className="w-full max-h-72 object-cover rounded-2xl border border-base-300"
                />
              ) : (
                <div className="p-8 rounded-2xl bg-base-200 text-center text-xs text-base-content/60">
                  No license document image uploaded yet.
                </div>
              )}

              <div className="text-xs space-y-1 bg-base-200/70 p-3.5 rounded-xl">
                <p><strong>Qualifications:</strong> {inspectDoc.qualifications}</p>
                <p><strong>Clinic Affiliation:</strong> {inspectDoc.clinicName}</p>
                <p><strong>Department:</strong> {inspectDoc.department}</p>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setInspectDoc(null)}
                  className="btn btn-sm btn-ghost rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
