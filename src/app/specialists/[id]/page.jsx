"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  BadgeCheck,
  Building2,
  MapPin,
  Star,
  Calendar,
  Clock,
  Video,
  CreditCard,
  ShieldCheck,
  Heart,
  ArrowLeft,
  BriefcaseMedical,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { CareSyncLoader } from "@/components/common/LoadingUI";

export default function SpecialistDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, savedDoctorIds, toggleSavedDoctor } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    apiRequest(`/doctors/${id}`)
      .then((res) => {
        setDoctor(res.doctor);
        setSlots(res.slots || []);
        if (res.slots?.length > 0) {
          setSelectedSlotId(res.slots[0]._id);
        }
      })
      .catch((err) => {
        toast.error(err.message || "Could not load specialist profile.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (user?.phone) setPatientPhone(user.phone);
  }, [user]);

  const selectedSlot = slots.find((s) => s._id === selectedSlotId);
  const isSaved = doctor ? savedDoctorIds.includes(doctor._id) : false;

  async function handleBookAndPay(e) {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to book a consultation.");
      router.push("/login");
      return;
    }

    if (user.role === "operator") {
      toast.error("Doctor accounts cannot book consultations. Please sign in as a Patient.");
      return;
    }

    if (!selectedSlotId) {
      toast.error("Please select an available consultation slot.");
      return;
    }

    setBookingLoading(true);
    try {
      // Step 1: Create Pending Appointment (runs Challenge 2 collision check on backend)
      const bookingRes = await apiRequest("/appointments", {
        method: "POST",
        body: {
          slotId: selectedSlotId,
          symptoms,
          medicalHistory,
          patientPhone,
        },
      });

      const appointmentId = bookingRes.appointment._id;
      toast.success("Slot reserved! Redirecting to secure Stripe payment...");

      // Step 2: Create Stripe Checkout Session
      const paymentRes = await apiRequest("/payments/create-checkout-session", {
        method: "POST",
        body: { appointmentId },
      });

      if (paymentRes.url) {
        window.location.href = paymentRes.url;
      } else {
        router.push("/dashboard/patient/appointments");
      }
    } catch (error) {
      toast.error(error.message || "Booking failed. Please try another slot.");
      setBookingLoading(false);
    }
  }

  if (loading) {
    return <CareSyncLoader label="Loading specialist profile & open slots..." fullScreen />;
  }

  if (!doctor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">Specialist not found</h1>
        <Link href="/specialists" className="btn bg-teal-600 text-white border-none rounded-xl">
          Back to Specialists
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href="/specialists"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-base-content/70 hover:text-teal-600"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Specialists Directory
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Doctor Profile + Reviews */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={doctor.avatar}
                alt={doctor.name}
                className="w-28 h-28 rounded-2xl object-cover border border-base-300 shrink-0"
              />
              <div className="flex-1 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-extrabold">{doctor.name}</h1>
                      {doctor.isVerified && (
                        <span className="badge bg-teal-600/15 text-teal-700 border-teal-300 gap-1 font-semibold">
                          <BadgeCheck className="w-3.5 h-3.5" /> Verified
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-teal-600">
                      {doctor.department} — {doctor.specialty}
                    </p>
                  </div>

                  {(!user || user.role === "patient") && (
                    <button
                      type="button"
                      onClick={() => toggleSavedDoctor(doctor._id)}
                      className={`btn btn-ghost btn-circle btn-sm ${
                        isSaved ? "text-rose-500" : "text-base-content/50"
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isSaved ? "fill-rose-500" : ""}`} />
                    </button>
                  )}
                </div>

                <p className="text-xs text-base-content/70">{doctor.qualifications}</p>

                <div className="flex flex-wrap gap-4 pt-2 text-xs text-base-content/75">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {Number(doctor.rating || 4.8).toFixed(1)} ({doctor.reviewCount || 0} reviews)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BriefcaseMedical className="w-4 h-4 text-teal-600" />
                    {doctor.experienceYears} years experience
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    Reg: {doctor.licenseNumber}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-base-200 text-sm">
              <div className="flex items-center gap-2 text-base-content/80">
                <Building2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{doctor.clinicName}</span>
              </div>
              <div className="flex items-center gap-2 text-base-content/80">
                <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{doctor.location}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="font-bold text-base">About the Specialist</h2>
              <p className="text-sm text-base-content/75 leading-relaxed">{doctor.bio}</p>
            </div>

            {doctor.conditionsTreated?.length > 0 && (
              <div className="space-y-2">
                <h2 className="font-bold text-sm">Conditions Treated</h2>
                <div className="flex flex-wrap gap-2">
                  {doctor.conditionsTreated.map((cond) => (
                    <span
                      key={cond}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-base-200 border border-base-300"
                    >
                      {cond}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Patient Reviews */}
          <div className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-lg">
              Patient Reviews ({doctor.reviews?.length || 0})
            </h2>
            {!doctor.reviews || doctor.reviews.length === 0 ? (
              <p className="text-sm text-base-content/60">No patient reviews yet.</p>
            ) : (
              <div className="space-y-3">
                {doctor.reviews.map((rev, index) => (
                  <div
                    key={rev._id || index}
                    className="p-4 rounded-2xl bg-base-200/50 border border-base-300 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{rev.patientName}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating}
                      </span>
                    </div>
                    <p className="text-xs text-base-content/75">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Slot Picker & Instant Stripe Booking */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleBookAndPay}
            className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-md space-y-5 sticky top-24"
          >
            <div className="flex items-center justify-between pb-4 border-b border-base-200">
              <div>
                <h2 className="font-extrabold text-xl">Book Consultation</h2>
                <p className="text-xs text-base-content/60">Instant slot reservation & Stripe receipt</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-base-content/60 block">Fee</span>
                <span className="text-2xl font-extrabold text-teal-600">
                  ৳{Number(selectedSlot ? selectedSlot.fee : doctor.consultationFee).toLocaleString()} BDT
                </span>
              </div>
            </div>

            {/* Available Slots */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-teal-600" />
                Select Available Time Slot
              </label>

              {slots.length === 0 ? (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                  No upcoming open slots right now. Please check back later or explore another specialist.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {slots.map((slot) => {
                    const active = selectedSlotId === slot._id;
                    return (
                      <button
                        type="button"
                        key={slot._id}
                        onClick={() => setSelectedSlotId(slot._id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          active
                            ? "border-teal-600 bg-teal-600/10 ring-1 ring-teal-600"
                            : "border-base-300 hover:border-teal-400"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>{slot.date}</span>
                          <span
                            className={`badge badge-xs border-none ${
                              slot.mode === "Online"
                                ? "bg-sky-100 text-sky-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {slot.mode}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-base-content/75 mt-1">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          {slot.startTime} – {slot.endTime}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Patient Intake Fields */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Contact Phone</label>
                <input
                  type="text"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="input input-bordered input-sm w-full rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Current Symptoms / Reason for Visit</label>
                <textarea
                  rows={2}
                  required
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Briefly describe your symptoms or question..."
                  className="textarea textarea-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Medical History / Medications (Optional)</label>
                <textarea
                  rows={2}
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Allergies, ongoing prescriptions, or chronic conditions..."
                  className="textarea textarea-bordered w-full rounded-xl text-sm"
                />
              </div>
            </div>

            {selectedSlot && (
              <div className="p-3.5 rounded-2xl bg-base-200/70 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-base-content/70">Consultation Type:</span>
                  <span className="font-semibold flex items-center gap-1">
                    {selectedSlot.mode === "Online" && <Video className="w-3.5 h-3.5 text-sky-600" />}
                    {selectedSlot.mode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-base-content/70">Selected Time:</span>
                  <span className="font-semibold">
                    {selectedSlot.date} at {selectedSlot.startTime}
                  </span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={bookingLoading || slots.length === 0}
              className="btn w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white border-none font-bold"
            >
              {bookingLoading ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  Confirm & Pay ৳{Number(selectedSlot ? selectedSlot.fee : doctor.consultationFee).toLocaleString()} BDT via Stripe
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
