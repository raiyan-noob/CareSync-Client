"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  HeartPulse,
  Menu,
  X,
  Sun,
  Moon,
  LayoutDashboard,
  CalendarCheck,
  UserCircle,
  LogOut,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/specialists", label: "Find Specialists" },
  { href: "/clinics", label: "Clinics & Departments" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant", highlight: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardHref =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "operator"
        ? "/dashboard/operator"
        : "/dashboard/patient";

  const queueHref =
    user?.role === "admin"
      ? "/dashboard/admin/doctors"
      : user?.role === "operator"
        ? "/dashboard/operator/patients"
        : "/dashboard/patient/appointments";

  const queueLabel =
    user?.role === "operator"
      ? "Schedule Queue"
      : user?.role === "admin"
        ? "Doctor Approvals"
        : "My Appointments";

  const roleLabel =
    user?.role === "operator" ? "Specialist" : user?.role === "admin" ? "Admin" : "Patient";

  async function handleLogout() {
    await logout();
    setMobileOpen(false);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 bg-base-100/90 backdrop-blur-md border-b border-base-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm group-hover:bg-teal-700 transition-colors">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-base-content">
              Care<span className="text-teal-600">Sync</span>
            </span>
            <p className="text-[10px] font-medium text-base-content/60 -mt-1">
              Telehealth Platform
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? "bg-teal-600/10 text-teal-600 font-semibold"
                    : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
                }`}
              >
                {item.highlight && <Sparkles className="w-4 h-4 text-teal-600" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="btn btn-ghost btn-circle btn-sm"
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {loading ? (
            <span className="loading loading-spinner loading-sm text-teal-600" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-full border border-base-300 hover:border-teal-500 transition-colors cursor-pointer bg-base-100"
              >
                <img
                  src={
                    user.avatar ||
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
                  }
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border border-teal-500/30"
                />
                <div className="hidden sm:flex flex-col text-left leading-tight pr-1">
                  <span className="text-xs font-semibold max-w-[110px] truncate">{user.name}</span>
                  <span className="badge badge-xs bg-teal-600 text-white border-none mt-0.5 capitalize">
                    {roleLabel}
                  </span>
                </div>
              </div>

              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-2xl z-50 w-60 p-2 shadow-xl border border-base-300 mt-2"
              >
                <li className="px-3 py-2 border-b border-base-200 mb-1 pointer-events-none">
                  <div className="flex flex-col items-start gap-0.5 p-0">
                    <span className="font-bold text-sm">{user.name}</span>
                    <span className="text-xs text-base-content/60 truncate w-full">{user.email}</span>
                  </div>
                </li>
                <li>
                  <Link href={dashboardHref} className="rounded-lg">
                    <LayoutDashboard className="w-4 h-4 text-teal-600" />
                    {roleLabel} Dashboard
                  </Link>
                </li>
                <li>
                  <Link href={queueHref} className="rounded-lg">
                    <CalendarCheck className="w-4 h-4 text-teal-600" />
                    {queueLabel}
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="rounded-lg">
                    <UserCircle className="w-4 h-4 text-teal-600" />
                    Profile Settings
                  </Link>
                </li>
                <li className="mt-1 pt-1 border-t border-base-200">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg text-error hover:bg-error/10"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/login" className="btn btn-ghost btn-sm rounded-lg font-semibold">
                Login
              </Link>
              <Link
                href="/register"
                className="btn btn-sm rounded-lg bg-teal-600 hover:bg-teal-700 text-white border-none font-semibold px-4"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            className="btn btn-ghost btn-square btn-sm lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-base-300 bg-base-100 px-4 py-4 space-y-2 shadow-lg">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? "bg-teal-600/10 text-teal-600 font-semibold" : "hover:bg-base-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {!user && (
            <div className="pt-2 border-t border-base-200 flex gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="btn btn-outline btn-sm flex-1 rounded-lg"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="btn btn-sm flex-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white border-none"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
