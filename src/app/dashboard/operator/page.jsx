"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BadgeCheck, Save, Upload, Stethoscope } from "lucide-react";
import OperatorLayout from "@/components/dashboard/operator/OperatorLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";
import { uploadImageToImgBB } from "@/utils/imgbb";

export default function OperatorDashboardPage() {
  const [departments, setDepartments] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  const [form, setForm] = useState({
    department: "General Medicine",
    specialty: "",
    qualifications: "",
    experienceYears: 5,
    clinicName: "",
    location: "",
    consultationFee: 1500,
    bio: "",
    conditionsTreated: "",
    licenseNumber: "",
    licenseDocumentUrl: "",
  });

  useEffect(() => {
    Promise.all([
      apiRequest("/departments").catch(() => ({ departments: [] })),
      apiRequest("/doctors/me/profile").catch(() => ({ doctor: null })),
    ])
      .then(([deptRes, docRes]) => {
        setDepartments(deptRes.departments || []);
        if (docRes.doctor) {
          const d = docRes.doctor;
          setDoctor(d);
          setForm({
            department: d.department || "General Medicine",
            specialty: d.specialty || "",
            qualifications: d.qualifications || "",
            experienceYears: d.experienceYears || 5,
            clinicName: d.clinicName || "",
            location: d.location || "",
            consultationFee: d.consultationFee || 1500,
            bio: d.bio || "",
            conditionsTreated: (d.conditionsTreated || []).join(", "),
            licenseNumber: d.licenseNumber || "",
            licenseDocumentUrl: d.licenseDocumentUrl || "",
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleLicenseUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingDoc(true);
    try {
      const url = await uploadImageToImgBB(file);
      setForm((prev) => ({ ...prev, licenseDocumentUrl: url }));
      toast.success("Medical license document uploaded via ImgBB!");
    } catch (error) {
      toast.error(error.message || "Document upload failed.");
    } finally {
      setUploadingDoc(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiRequest("/doctors/me/profile", {
        method: "PUT",
        body: form,
      });
      setDoctor(res.doctor);
      toast.success("Specialist profile saved successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <OperatorLayout>
      <div className="space-y-6">
        <div className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <Stethoscope className="w-6 h-6 text-teal-600" />
              Professional Specialist Profile
            </h1>
            <p className="text-sm text-base-content/70 mt-1">
              Keep your clinic affiliation, consultation fee, and medical license up to date for Admin verification.
            </p>
          </div>
          {doctor && (
            <div className="flex items-center gap-2">
              <StatusBadge status={doctor.approvalStatus} />
              {doctor.isVerified && (
                <span className="badge bg-teal-600 text-white border-none gap-1">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified
                </span>
              )}
            </div>
          )}
        </div>

        {loading ? (
          <div className="skeleton h-96 rounded-3xl" />
        ) : (
          <form
            onSubmit={handleSave}
            className="bg-base-100 border border-base-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Department</label>
                <select
                  value={form.department}
                  onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                  className="select select-bordered w-full rounded-xl text-sm"
                >
                  {departments.map((d) => (
                    <option key={d._id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Clinical Specialty Title</label>
                <input
                  type="text"
                  required
                  value={form.specialty}
                  onChange={(e) => setForm((p) => ({ ...p, specialty: e.target.value }))}
                  placeholder="e.g., Interventional Cardiologist"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Qualifications / Degrees</label>
                <input
                  type="text"
                  required
                  value={form.qualifications}
                  onChange={(e) => setForm((p) => ({ ...p, qualifications: e.target.value }))}
                  placeholder="MBBS, FCPS, MD"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Years of Experience</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={form.experienceYears}
                  onChange={(e) => setForm((p) => ({ ...p, experienceYears: Number(e.target.value) }))}
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Clinic / Hospital Affiliation</label>
                <input
                  type="text"
                  required
                  value={form.clinicName}
                  onChange={(e) => setForm((p) => ({ ...p, clinicName: e.target.value }))}
                  placeholder="HeartCare Medical Center"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">City / Location</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                  placeholder="Dhaka"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Default Consultation Fee (BDT, 1000–5000)</label>
                <input
                  type="number"
                  min="1000"
                  max="5000"
                  required
                  value={form.consultationFee}
                  onChange={(e) => setForm((p) => ({ ...p, consultationFee: Number(e.target.value) }))}
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">Medical License / BMDC Reg. Number</label>
                <input
                  type="text"
                  required
                  value={form.licenseNumber}
                  onChange={(e) => setForm((p) => ({ ...p, licenseNumber: e.target.value }))}
                  placeholder="BMDC-A-48219"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Conditions Treated (comma-separated)</label>
              <input
                type="text"
                value={form.conditionsTreated}
                onChange={(e) => setForm((p) => ({ ...p, conditionsTreated: e.target.value }))}
                placeholder="Hypertension, Chest Pain, Arrhythmia"
                className="input input-bordered w-full rounded-xl text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Medical License / Certificate Image (ImgBB)</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={form.licenseDocumentUrl}
                  onChange={(e) => setForm((p) => ({ ...p, licenseDocumentUrl: e.target.value }))}
                  placeholder="https://i.ibb.co/..."
                  className="input input-bordered flex-1 rounded-xl text-sm"
                />
                <label className="btn btn-outline rounded-xl cursor-pointer shrink-0">
                  {uploadingDoc ? (
                    <span className="loading loading-spinner loading-xs" />
                  ) : (
                    <>
                      <Upload className="w-4 h-4" /> Upload
                    </>
                  )}
                  <input type="file" accept="image/*" className="hidden" onChange={handleLicenseUpload} />
                </label>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Professional Bio</label>
              <textarea
                rows={4}
                value={form.bio}
                onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                className="textarea textarea-bordered w-full rounded-xl text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl px-6"
            >
              {saving ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Specialist Profile
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </OperatorLayout>
  );
}
