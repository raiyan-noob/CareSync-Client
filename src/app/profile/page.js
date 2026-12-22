"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Camera, Save, UserCircle } from "lucide-react";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { uploadImageToImgBB } from "@/utils/imgbb";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    bio: "",
    avatar: "",
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        city: user.city || "",
        bio: user.bio || "",
        avatar: user.avatar || "",
      });
    }
  }, [user]);

  async function handleAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setForm((prev) => ({ ...prev, avatar: url }));
      toast.success("Avatar uploaded via ImgBB! Click Save Changes to apply.");
    } catch (error) {
      toast.error(error.message || "Avatar upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest("/users/profile", {
        method: "PATCH",
        body: form,
      });
      await refreshUser();
      toast.success("Your profile has been updated!");
    } catch (error) {
      toast.error(error.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-base-100 border border-base-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-base-200">
            <div className="relative w-24 h-24 shrink-0">
              <img
                src={
                  form.avatar ||
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80"
                }
                alt={form.name || "User Avatar"}
                className="w-24 h-24 rounded-2xl object-cover border-2 border-teal-500/30"
              />
              <label
                title="Upload new photo via ImgBB"
                className="absolute -bottom-2 -right-2 btn btn-circle btn-xs bg-teal-600 hover:bg-teal-700 text-white border-none cursor-pointer"
              >
                {uploading ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  <Camera className="w-3.5 h-3.5" />
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
              </label>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold flex items-center gap-2">
                <UserCircle className="w-6 h-6 text-teal-600" />
                My Profile Settings
              </h1>
              <p className="text-sm text-base-content/70 mt-1">
                Manage your personal information, contact details, and profile avatar.
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge bg-teal-600 text-white border-none capitalize">
                  {user?.role === "operator" ? "Specialist / Operator" : user?.role}
                </span>
                <span className="text-xs text-base-content/60">{user?.email}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-base-content/80">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-base-content/80">Phone Number</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+880 1XXX-XXXXXX"
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-base-content/80">City / Location</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                  placeholder="Dhaka, Chattogram, Sylhet..."
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-base-content/80">Avatar URL</label>
                <input
                  type="url"
                  value={form.avatar}
                  onChange={(e) => setForm((p) => ({ ...p, avatar: e.target.value }))}
                  placeholder="https://i.ibb.co/..."
                  className="input input-bordered w-full rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-base-content/80">Short Bio / Health Note</label>
              <textarea
                rows={4}
                value={form.bio}
                onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                placeholder="Tell us a little about yourself..."
                className="textarea textarea-bordered w-full rounded-xl text-sm"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl px-6"
              >
                {saving ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}
