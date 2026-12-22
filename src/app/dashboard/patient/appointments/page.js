"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  CalendarCheck,
  CreditCard,
  FileText,
  Star,
  Video,
  XCircle,
  Download,
} from "lucide-react";
import PatientLayout from "@/components/dashboard/patient/PatientLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";
import { downloadPrescriptionPdf } from "@/utils/invoicePdf";

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeRx, setActiveRx] = useState(null);
  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);

  async function loadAppointments() {
    try {
      const res = await apiRequest("/appointments/my");
      setAppointments(res.appointments || []);
    } catch (error) {
      toast.error(error.message || "Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  async function handleCancel(appointmentId) {
    try {
      await apiRequest(`/appointments/${appointmentId}/cancel`, { method: "PATCH" });
      toast.success("Pending appointment cancelled.");
      loadAppointments();
    } catch (error) {
      toast.error(error.message || "Could not cancel appointment.");
    }
  }

  async function handlePayNow(appointmentId) {
    try {
      toast.info("Opening Stripe secure checkout...");
      const res = await apiRequest("/payments/create-checkout-session", {
        method: "POST",
        body: { appointmentId },
      });
      if (res.url) window.location.href = res.url;
    } catch (error) {
      toast.error(error.message || "Failed to start Stripe checkout.");
    }
  }

  async function handleSubmitReview(e) {
    e.preventDefault();
    if (!reviewTarget) return;
    setSubmittingReview(true);
    try {
      await apiRequest(`/doctors/${reviewTarget.doctorId}/reviews`, {
        method: "POST",
        body: {
          rating: reviewForm.rating,
          comment: reviewForm.comment,
          appointmentId: reviewTarget._id,
        },
      });
      toast.success("Thank you! Your specialist review has been posted.");
      setReviewTarget(null);
      setReviewForm({ rating: 5, comment: "" });
      loadAppointments();
    } catch (error) {
      toast.error(error.message || "Could not submit review.");
    } finally {
      setSubmittingReview(false);
    }
  }

  const filtered =
    statusFilter === "all"
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <CalendarCheck className="w-6 h-6 text-teal-600" />
              My Appointments
            </h1>
            <p className="text-sm text-base-content/70">
              Track consultation status, pay pending bookings, or download digital prescriptions.
            </p>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select select-bordered select-sm rounded-xl"
          >
            <option value="all">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-32 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-base-100 border border-base-300 rounded-2xl p-10 text-center text-sm text-base-content/60">
            No appointments found for this filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((appt) => (
              <div
                key={appt._id}
                className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-teal-600">
                        {appt.bookingReference}
                      </span>
                      <StatusBadge status={appt.status} />
                      <StatusBadge status={appt.paymentStatus} />
                    </div>
                    <h3 className="font-bold text-lg">{appt.doctorName}</h3>
                    <p className="text-xs text-base-content/70">
                      {appt.doctorDepartment} • {appt.clinicName}
                    </p>
                    <p className="text-xs font-medium mt-1">
                      {appt.date} | {appt.startTime} – {appt.endTime} |{" "}
                      <span className="text-teal-600 font-semibold">{appt.mode}</span> |{" "}
                      <span className="font-bold">${appt.fee}</span>
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {appt.status === "Pending" && appt.paymentStatus !== "Paid" && (
                      <button
                        type="button"
                        onClick={() => handlePayNow(appt._id)}
                        className="btn btn-xs sm:btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-1"
                      >
                        <CreditCard className="w-3.5 h-3.5" /> Pay Now
                      </button>
                    )}

                    {appt.status === "Pending" && (
                      <button
                        type="button"
                        onClick={() => handleCancel(appt._id)}
                        className="btn btn-xs sm:btn-sm btn-outline btn-error rounded-xl gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Cancel
                      </button>
                    )}

                    {appt.mode === "Online" &&
                      appt.meetingLink &&
                      ["Confirmed", "In-Progress"].includes(appt.status) && (
                        <a
                          href={appt.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-xs sm:btn-sm bg-sky-600 hover:bg-sky-700 text-white border-none rounded-xl gap-1"
                        >
                          <Video className="w-3.5 h-3.5" /> Join Video
                        </a>
                      )}

                    {(appt.prescription || appt.consultationNotes) && (
                      <button
                        type="button"
                        onClick={() => setActiveRx(appt)}
                        className="btn btn-xs sm:btn-sm btn-outline rounded-xl gap-1"
                      >
                        <FileText className="w-3.5 h-3.5 text-teal-600" /> Prescription
                      </button>
                    )}

                    {appt.status === "Completed" && !appt.patientRating && (
                      <button
                        type="button"
                        onClick={() => setReviewTarget(appt)}
                        className="btn btn-xs sm:btn-sm btn-outline rounded-xl gap-1"
                      >
                        <Star className="w-3.5 h-3.5 text-amber-500" /> Leave Review
                      </button>
                    )}
                  </div>
                </div>

                {appt.symptoms && (
                  <p className="text-xs text-base-content/70 bg-base-200/60 rounded-xl p-3">
                    <strong>Reported Symptoms:</strong> {appt.symptoms}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Digital Prescription Viewer Modal */}
        {activeRx && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-base-100 border border-base-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-base-200 pb-3">
                <div>
                  <h3 className="font-extrabold text-lg">Digital Prescription & Notes</h3>
                  <p className="text-xs text-base-content/60">
                    {activeRx.doctorName} • {activeRx.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRx(null)}
                  className="btn btn-ghost btn-sm btn-circle"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase text-teal-600 mb-1">Rx Prescription</p>
                  <div className="p-3.5 rounded-xl bg-base-200 whitespace-pre-line text-xs leading-relaxed">
                    {activeRx.prescription || "No medications prescribed."}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-teal-600 mb-1">Consultation Notes</p>
                  <div className="p-3.5 rounded-xl bg-base-200 whitespace-pre-line text-xs leading-relaxed">
                    {activeRx.consultationNotes || "No extra notes provided."}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => downloadPrescriptionPdf(activeRx)}
                  className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-1.5"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRx(null)}
                  className="btn btn-sm btn-ghost rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Review Modal */}
        {reviewTarget && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmitReview}
              className="bg-base-100 border border-base-300 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4"
            >
              <h3 className="font-extrabold text-lg">Rate {reviewTarget.doctorName}</h3>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Rating (1 to 5 Stars)</label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm((p) => ({ ...p, rating: Number(e.target.value) }))}
                  className="select select-bordered w-full rounded-xl text-sm"
                >
                  <option value={5}>5 — Excellent Care</option>
                  <option value={4}>4 — Very Good</option>
                  <option value={3}>3 — Satisfactory</option>
                  <option value={2}>2 — Needs Improvement</option>
                  <option value={1}>1 — Poor</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Your Feedback</label>
                <textarea
                  rows={3}
                  required
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((p) => ({ ...p, comment: e.target.value }))}
                  placeholder="Share how your consultation went..."
                  className="textarea textarea-bordered w-full rounded-xl text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReviewTarget(null)}
                  className="btn btn-sm btn-ghost rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl"
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </PatientLayout>
  );
}
