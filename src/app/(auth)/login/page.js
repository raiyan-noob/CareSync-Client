"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HeartPulse, Mail, Lock, LogIn } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { AmbientBackground } from "@/components/common/MotionPrimitives";

export default function LoginPage() {
  const router = useRouter();
  const { loginWithEmail, loginWithGoogle } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const loggedInUser = await loginWithEmail(email, password);
      toast.success(`Welcome back, ${loggedInUser.name}!`);

      if (loggedInUser.role === "admin") router.push("/dashboard/admin");
      else if (loggedInUser.role === "operator") router.push("/dashboard/operator");
      else router.push("/dashboard/patient");
    } catch (error) {
      toast.error(error.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemoAccount(demoEmail, demoPass) {
    setEmail(demoEmail);
    setPassword(demoPass);
    toast.info("Demo credentials filled. Click Sign In to continue.");
  }

  return (
    <div className="relative overflow-hidden min-h-[78vh] flex items-center justify-center px-4 py-12">
      <AmbientBackground variant="page" />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="w-full max-w-md glass-surface border border-base-300 rounded-3xl shadow-xl p-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center mx-auto">
            <HeartPulse className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold">Sign in to CareSync</h1>
          <p className="text-sm text-base-content/70">
            Access your appointments, specialist schedule, or admin panel.
          </p>
        </div>

        {/* Google OAuth Login */}
        <button
          type="button"
          onClick={loginWithGoogle}
          className="btn btn-outline w-full rounded-xl gap-2 font-semibold"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-.98.66-2.23 1.06-3.42 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
          </svg>
          Continue with Google
        </button>

        <div className="divider text-xs text-base-content/50 my-2">OR SIGN IN WITH EMAIL</div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-base-content/80">Email Address</label>
            <div className="input input-bordered flex items-center gap-2 rounded-xl w-full">
              <Mail className="w-4 h-4 text-base-content/50" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="grow text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-base-content/80">Password</label>
            <div className="input input-bordered flex items-center gap-2 rounded-xl w-full">
              <Lock className="w-4 h-4 text-base-content/50" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="grow text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white border-none font-semibold"
          >
            {submitting ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <>
                <LogIn className="w-4 h-4" /> Sign In
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credential Buttons */}
        <div className="bg-base-200/70 rounded-2xl p-3.5 space-y-2 border border-base-300">
          <p className="text-xs font-semibold text-base-content/70">Quick Demo Accounts:</p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => fillDemoAccount("patient@caresync.com", "Patient@1234")}
              className="btn btn-xs btn-outline rounded-lg"
            >
              Patient
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount("doctor@caresync.com", "Doctor@1234")}
              className="btn btn-xs btn-outline rounded-lg"
            >
              Doctor
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount("admin@caresync.com", "Admin@1234")}
              className="btn btn-xs btn-outline rounded-lg"
            >
              Admin
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-base-content/70">
          New to CareSync?{" "}
          <Link href="/register" className="text-teal-600 font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
