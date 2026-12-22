"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Users, FileEdit, CheckSquare, Download, Save } from "lucide-react";
import OperatorLayout from "@/components/dashboard/operator/OperatorLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";
import { downloadPrescriptionPdf } from "@/utils/invoicePdf";

export default function OperatorPatientsQueuePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [clinicalForm, setClinicalForm] = useState({
    status: "Confirmed",
    attended: false,
    prescription: "",
    consultationNotes: "",
  });
  const [saving, setSaving] = useState(false);

  async function loadQueue() {
    try {
      const res = await apiRequest("/appointments/operator-queue");
      setAppointments(res.appointments || []);
    } catch (error) {
      toast.error(error.message || "Failed to load patient queue.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQueue();
  }, []);

  function openClinicalDrawer(appt) {
    setSelectedAppt(appt);
    setClinicalForm({
      status: appt.status,
      attended: Boolean(appt.attended),
      prescription: appt.prescription || "",
      consultationNotes: appt.consultationNotes || "",
    });
  }

  async function handleQuickStatus(apptId, status, attended) {
    try {
      await apiRequest(`/appointments/${apptId}/operator-update`, {
        method: "PATCH",
        body: { status, ...(typeof attended === "boolean" ? { attended } : {}) },
      });
      toast.success(`Appointment marked as ${status}.`);
      loadQueue();
    } catch (error) {
      toast.error(error.message || "Update failed.");
    }
  }

  async function handleSaveClinicalRecord(e) {
    e.preventDefault();
    if (!selectedAppt) return;
    setSaving(true);
    try {
      await apiRequest(`/appointments/${selectedAppt._id}/operator-update`, {
        method: "PATCH",
        body: clinicalForm,
      });
      toast.success("Digital prescription & consultation progress saved!");
      setSelectedAppt(null);
      loadQueue();
    } catch (error) {
      toast.error(error.message || "Failed to save clinical record.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <OperatorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Users className="w-6 h-6 text-teal-600" />
            My Patients Queue
          </h1>
          <p className="text-sm text-base-content/70">
            Review patient symptom logs, mark attendance, update consultation progress, and issue digital prescriptions.
          </p>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-36 rounded-2xl" />
            ))}
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-base-100 border border-base-300 rounded-2xl p-10 text-center text-sm text-base-content/60">
            No scheduled patients in your queue yet.
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appt) => (
              <div
                key={appt._id}
                className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-teal-600">
                        {appt.bookingReference}
                      </span>
                      <StatusBadge status={appt.status} />
                      <StatusBadge status={appt.paymentStatus} />
                      {appt.attended && (
                        <span className="badge badge-xs bg-emerald-100 text-emerald-800 border-none">
                          Attended
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-lg">{appt.patientName}</h3>
                    <p className="text-xs text-base-content/70">
                      {appt.patientEmail} {appt.patientPhone ? `• ${appt.patientPhone}` : ""}
                    </p>
                    <p className="text-xs font-medium">
                      {appt.date} | {appt.startTime} – {appt.endTime} | {appt.mode} | ${appt.fee}
                    </p>
                  </div>

                  {/* Quick Progress Controls */}
                  <div className="flex flex-wrap gap-2">
                    {appt.status !== "In-Progress" && appt.status !== "Completed" && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(appt._id, "In-Progress", true)}
                        className="btn btn-xs sm:btn-sm btn-outline rounded-xl gap-1"
                      >
                        <CheckSquare className="w-3.5 h-3.5 text-sky-600" /> Start Visit
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openClinicalDrawer(appt)}
                      className="btn btn-xs sm:btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-1"
                    >
                      <FileEdit className="w-3.5 h-3.5" /> Prescription & Progress
                    </button>

                    {(appt.prescription || appt.consultationNotes) && (
                      <button
                        type="button"
                        onClick={() => downloadPrescriptionPdf(appt)}
                        className="btn btn-xs sm:btn-sm btn-ghost rounded-xl gap-1"
                        title="Download Prescription PDF"
                      >
                        <Download className="w-3.5 h-3.5" /> PDF
                      </button>
                    )}
                  </div>
                </div>

                {/* Patient Symptom & Medical History Log */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-base-200/60">
                    <span className="font-bold text-teal-700 block mb-0.5">Symptoms Log</span>
                    {appt.symptoms || "No symptoms specified."}
                  </div>
                  <div className="p-3 rounded-xl bg-base-200/60">
                    <span className="font-bold text-teal-700 block mb-0.5">Medical History</span>
                    {appt.medicalHistory || "No medical history notes."}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Prescription & Progress Editor Modal */}
        {selectedAppt && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <form
              onSubmit={handleSaveClinicalRecord}
              className="bg-base-100 border border-base-300 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-base-200 pb-3">
                <div>
                  <h3 className="font-extrabold text-lg">Consultation Record — {selectedAppt.patientName}</h3>
                  <p className="text-xs text-base-content/60">
                    {selectedAppt.date} • {selectedAppt.startTime} – {selectedAppt.endTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAppt(null)}
                  className="btn btn-ghost btn-sm btn-circle"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Appointment Progress</label>
                  <select
                    value={clinicalForm.status}
                    onChange={(e) => setClinicalForm((p) => ({ ...p, status: e.target.value }))}
                    className="select select-bordered select-sm w-full rounded-xl"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="In-Progress">In-Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 pt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={clinicalForm.attended}
                    onChange={(e) => setClinicalForm((p) => ({ ...p, attended: e.target.checked }))}
                    className="checkbox checkbox-sm checkbox-success"
                  />
                  <span className="text-sm font-medium">Mark Patient Attended</span>
                </label>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Digital Prescription (Rx)</label>
                <textarea
                  rows={4}
                  value={clinicalForm.prescription}
                  onChange={(e) => setClinicalForm((p) => ({ ...p, prescription: e.target.value }))}
                  placeholder="1. Medication name, dosage, frequency&#10;2. Lifestyle / follow-up advice"
                  className="textarea textarea-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Downloadable Consultation Notes</label>
                <textarea
                  rows={3}
                  value={clinicalForm.consultationNotes}
                  onChange={(e) =>
                    setClinicalForm((p) => ({ ...p, consultationNotes: e.target.value }))
                  }
                  placeholder="Clinical observations, vitals, and recommended lab work..."
                  className="textarea textarea-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAppt(null)}
                  className="btn btn-sm btn-ghost rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save & Issue Prescription"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </OperatorLayout>
  );
}
