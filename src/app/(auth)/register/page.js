"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HeartPulse, User, Mail, Lock, Image as ImageIcon, Upload, CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { uploadImageToImgBB } from "@/utils/imgbb";
import { AmbientBackground } from "@/components/common/MotionPrimitives";

export default function RegisterPage() {
  const router = useRouter();
  const { registerAccount, loginWithGoogle } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    avatar: "",
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Password validation requirements from assignment PDF
  const hasMinLength = form.password.length >= 6;
  const hasUppercase = /[A-Z]/.test(form.password);
  const hasLowercase = /[a-z]/.test(form.password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase;

  async function handleAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setForm((prev) => ({ ...prev, avatar: url }));
      toast.success("Profile photo uploaded!");
    } catch (error) {
      toast.error(error.message || "Failed to upload photo.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isPasswordValid) {
      toast.error("Password must be 6+ characters with at least one uppercase and one lowercase letter.");
      return;
    }

    setSubmitting(true);
    try {
      const createdUser = await registerAccount(form);
      toast.success("Account created successfully! Welcome to CareSync.");
      if (createdUser.role === "operator") {
        router.push("/dashboard/operator");
      } else {
        router.push("/dashboard/patient");
      }
    } catch (error) {
      toast.error(error.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative overflow-hidden min-h-[82vh] flex items-center justify-center px-4 py-12">
      <AmbientBackground variant="page" />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="w-full max-w-lg glass-surface border border-base-300 rounded-3xl shadow-xl p-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center mx-auto">
            <HeartPulse className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold">Create Your CareSync Account</h1>
          <p className="text-sm text-base-content/70">
            Join as a Patient to book specialists or as a Doctor / Clinic Operator.
          </p>
        </div>

        <button
          type="button"
          onClick={loginWithGoogle}
          className="btn btn-outline w-full rounded-xl gap-2 font-semibold"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-.98.66-2.23 1.06-3.42 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          </svg>
          Sign up with Google
        </button>

        <div className="divider text-xs text-base-content/50 my-2">OR REGISTER WITH EMAIL</div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-base-content/80">I am registering as:</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, role: "patient" }))}
                className={`p-3 rounded-xl border text-left transition-all ${
                  form.role === "patient"
                    ? "border-teal-600 bg-teal-600/10 text-teal-700 font-semibold"
                    : "border-base-300 hover:bg-base-200"
                }`}
              >
                <span className="block text-sm">Patient</span>
                <span className="block text-[11px] opacity-70 font-normal">
                  Search & book specialists
                </span>
              </button>
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, role: "operator" }))}
                className={`p-3 rounded-xl border text-left transition-all ${
                  form.role === "operator"
                    ? "border-teal-600 bg-teal-600/10 text-teal-700 font-semibold"
                    : "border-base-300 hover:bg-base-200"
                }`}
              >
                <span className="block text-sm">Doctor / Operator</span>
                <span className="block text-[11px] opacity-70 font-normal">
                  Manage slots & patients
                </span>
              </button>
            </div>
          </div>

          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-base-content/80">Full Name</label>
            <div className="input input-bordered flex items-center gap-2 rounded-xl w-full">
              <User className="w-4 h-4 text-base-content/50" />
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder={form.role === "operator" ? "Dr. Full Name" : "Your Full Name"}
                className="grow text-sm"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-base-content/80">Email Address</label>
            <div className="input input-bordered flex items-center gap-2 rounded-xl w-full">
              <Mail className="w-4 h-4 text-base-content/50" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@example.com"
                className="grow text-sm"
              />
            </div>
          </div>

          {/* Password with live validation checklist */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-base-content/80">Password</label>
            <div className="input input-bordered flex items-center gap-2 rounded-xl w-full">
              <Lock className="w-4 h-4 text-base-content/50" />
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
                className="grow text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-3 text-[11px] pt-1">
              <span className={`inline-flex items-center gap-1 ${hasMinLength ? "text-emerald-600" : "text-base-content/50"}`}>
                {hasMinLength ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                6+ characters
              </span>
              <span className={`inline-flex items-center gap-1 ${hasUppercase ? "text-emerald-600" : "text-base-content/50"}`}>
                {hasUppercase ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                1 uppercase
              </span>
              <span className={`inline-flex items-center gap-1 ${hasLowercase ? "text-emerald-600" : "text-base-content/50"}`}>
                {hasLowercase ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                1 lowercase
              </span>
            </div>
          </div>

          {/* Profile Image URL + Optional ImgBB Upload */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-base-content/80">
              Profile Image URL (or upload directly)
            </label>
            <div className="flex gap-2">
              <div className="input input-bordered flex items-center gap-2 rounded-xl flex-1">
                <ImageIcon className="w-4 h-4 text-base-content/50 shrink-0" />
                <input
                  type="url"
                  value={form.avatar}
                  onChange={(e) => setForm((p) => ({ ...p, avatar: e.target.value }))}
                  placeholder="https://i.ibb.co/..."
                  className="grow text-sm"
                />
              </div>
              <label className="btn btn-outline rounded-xl cursor-pointer shrink-0">
                {uploading ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  <>
                    <Upload className="w-4 h-4" /> Upload
                  </>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !isPasswordValid}
            className="btn w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white border-none font-semibold"
          >
            {submitting ? <span className="loading loading-spinner loading-sm" /> : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-base-content/70">
          Already have an account?{" "}
          <Link href="/login" className="text-teal-600 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
