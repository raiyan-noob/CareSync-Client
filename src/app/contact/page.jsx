"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PhoneCall, AlertCircle, Mail, MapPin, Send, Clock } from "lucide-react";
import { apiRequest } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest("/contact", {
        method: "POST",
        body: form,
      });
      toast.success(res.message || "Support ticket submitted!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error(error.message || "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
          Patient & Clinic Support
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Contact CareSync</h1>
        <p className="text-sm text-base-content/70">
          Need help with a booking, payment receipt, or doctor onboarding? Submit a support ticket
          or reach our 24/7 care desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Hotlines & Emergency Info */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-5 space-y-2">
            <h2 className="font-bold text-base flex items-center gap-2 text-rose-700">
              <AlertCircle className="w-5 h-5" />
              24/7 Emergency Medical Helpline
            </h2>
            <p className="text-xs leading-relaxed">
              For life-threatening emergencies, please call national emergency services immediately:
            </p>
            <p className="text-lg font-extrabold text-rose-700">Emergency Hotline: 999 / +880 9612-000999</p>
          </div>

          <div className="bg-base-100 border border-base-300 rounded-2xl p-6 space-y-4 shadow-sm">
            <h2 className="font-bold text-lg">Support Channels</h2>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Patient Support Desk: +880 9612-880900</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                <span>support@caresync-health.com</span>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                <span>House 42, Road 11, Banani, Dhaka 1213</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Support Hours: 24/7 Live Assistance</span>
              </p>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="rounded-2xl overflow-hidden border border-base-300 shadow-sm h-64">
            <iframe
              title="CareSync Headquarters Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.395%2C23.785%2C90.415%2C23.800&layer=mapnik"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Support Ticket Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-base-100 border border-base-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <h2 className="text-xl font-bold">Submit a Support Ticket</h2>
            <p className="text-xs text-base-content/70">
              Our care coordination team typically replies within 2 hours.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Full Name"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                placeholder="e.g., Question about appointment rescheduling"
                className="input input-bordered w-full rounded-xl text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Describe how our team can help you..."
                className="textarea textarea-bordered w-full rounded-xl text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl px-6"
            >
              {submitting ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <Send className="w-4 h-4" /> Submit Ticket
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
