"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CalendarPlus, Clock, Edit3, Trash2, Check, X } from "lucide-react";
import OperatorLayout from "@/components/dashboard/operator/OperatorLayout";
import { apiRequest } from "@/lib/api";
import { TableSkeleton } from "@/components/common/LoadingUI";

export default function OperatorSchedulePage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [form, setForm] = useState({
    date: tomorrow,
    startTime: "10:00",
    endTime: "10:30",
    fee: 2000,
    mode: "Online",
  });

  async function loadSlots() {
    try {
      const res = await apiRequest("/slots/my");
      setSlots(res.slots || []);
    } catch (error) {
      toast.error(error.message || "Failed to load schedule.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSlots();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await apiRequest(`/slots/${editingId}`, {
          method: "PATCH",
          body: form,
        });
        toast.success("Consultation slot updated.");
        setEditingId(null);
      } else {
        await apiRequest("/slots", {
          method: "POST",
          body: form,
        });
        toast.success("New consultation slot added!");
      }
      loadSlots();
    } catch (error) {
      toast.error(error.message || "Could not save slot.");
    } finally {
      setSaving(false);
    }
  }

  function startEdit(slot) {
    setEditingId(slot._id);
    setForm({
      date: slot.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      fee: slot.fee,
      mode: slot.mode,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm({
      date: tomorrow,
      startTime: "10:00",
      endTime: "10:30",
      fee: 2000,
      mode: "Online",
    });
  }

  async function handleDelete(slotId) {
    try {
      await apiRequest(`/slots/${slotId}`, { method: "DELETE" });
      toast.success("Slot removed from your schedule.");
      loadSlots();
    } catch (error) {
      toast.error(error.message || "Failed to delete slot.");
    }
  }

  return (
    <OperatorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <CalendarPlus className="w-6 h-6 text-teal-600" />
            Manage Schedule & Consultation Slots
          </h1>
          <p className="text-sm text-base-content/70">
            Doctor ID, name, and clinic affiliation are automatically attached from your active session. Overlapping slots are automatically blocked.
          </p>
        </div>

        {/* Create / Edit Slot Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base">
              {editingId ? "Edit Consultation Slot" : "Create New Time Slot"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="btn btn-ghost btn-xs text-rose-500 gap-1"
              >
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold">Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                className="input input-bordered input-sm w-full rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Start Time</label>
              <input
                type="time"
                required
                value={form.startTime}
                onChange={(e) => setForm((p) => ({ ...p, startTime: e.target.value }))}
                className="input input-bordered input-sm w-full rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">End Time</label>
              <input
                type="time"
                required
                value={form.endTime}
                onChange={(e) => setForm((p) => ({ ...p, endTime: e.target.value }))}
                className="input input-bordered input-sm w-full rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Fee (BDT, 500–5000)</label>
              <input
                type="number"
                min="500"
                max="5000"
                required
                value={form.fee}
                onChange={(e) => setForm((p) => ({ ...p, fee: Number(e.target.value) }))}
                className="input input-bordered input-sm w-full rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Mode</label>
              <select
                value={form.mode}
                onChange={(e) => setForm((p) => ({ ...p, mode: e.target.value }))}
                className="select select-bordered select-sm w-full rounded-xl"
              >
                <option value="Online">Online</option>
                <option value="In-Person">In-Person</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl px-5"
          >
            {saving ? (
              <span className="loading loading-spinner loading-xs" />
            ) : (
              <>
                <Check className="w-4 h-4" />
                {editingId ? "Update Slot" : "Add Slot to Schedule"}
              </>
            )}
          </button>
        </form>

        {/* Slots Table */}
        <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <TableSkeleton rows={4} />
          ) : slots.length === 0 ? (
            <div className="p-10 text-center text-sm text-base-content/60">
              No consultation slots scheduled yet. Create your first slot above!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra text-sm">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time Window</th>
                    <th>Mode</th>
                    <th>Fee</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {slots.map((slot) => (
                    <tr key={slot._id}>
                      <td className="font-semibold">{slot.date}</td>
                      <td>
                        <span className="inline-flex items-center gap-1 text-xs font-medium">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          {slot.startTime} – {slot.endTime}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge badge-sm border-none ${
                            slot.mode === "Online"
                              ? "bg-sky-100 text-sky-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {slot.mode}
                        </span>
                      </td>
                      <td className="font-bold">৳{Number(slot.fee).toLocaleString()}</td>
                      <td>
                        <span
                          className={`badge badge-sm border-none ${
                            slot.isBooked
                              ? "bg-amber-100 text-amber-800"
                              : "bg-teal-100 text-teal-800"
                          }`}
                        >
                          {slot.isBooked ? "Booked" : "Open"}
                        </span>
                      </td>
                      <td className="text-right space-x-1">
                        <button
                          type="button"
                          disabled={slot.isBooked}
                          onClick={() => startEdit(slot)}
                          className="btn btn-ghost btn-xs text-teal-600"
                          title="Edit Slot"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={slot.isBooked}
                          onClick={() => handleDelete(slot._id)}
                          className="btn btn-ghost btn-xs text-rose-600"
                          title="Delete Slot"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </OperatorLayout>
  );
}
