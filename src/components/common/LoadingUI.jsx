"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HeartPulse } from "lucide-react";

/**
 * Branded CareSync pulsing heartbeat loader with soft concentric ripple rings.
 */
export function CareSyncLoader({ label = "Loading CareSync...", fullScreen = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 px-4 ${
        fullScreen ? "min-h-[70vh]" : "min-h-[40vh]"
      }`}
    >
      <div className="relative flex items-center justify-center w-20 h-20">
        {/* Outer expanding ripple ring */}
        <motion.span
          animate={{ scale: [0.9, 1.55], opacity: [0.5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          className="absolute inset-0 rounded-full border-2 border-teal-500/60"
        />
        {/* Second staggered ripple ring */}
        <motion.span
          animate={{ scale: [0.9, 1.55], opacity: [0.4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.55 }}
          className="absolute inset-0 rounded-full border-2 border-emerald-400/50"
        />

        {/* Center Heartbeat Icon */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/30"
        >
          <HeartPulse className="w-7 h-7" />
        </motion.div>
      </div>

      <div className="text-center space-y-1">
        <p className="text-sm font-semibold text-base-content">{label}</p>
        <div className="flex items-center justify-center gap-1">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.18 }}
              className="w-1.5 h-1.5 rounded-full bg-teal-600"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Sleek top progress bar that animates briefly whenever the user navigates to a new page.
 */
export function TopRouteProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 450);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={pathname}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
          className="fixed top-0 left-0 right-0 h-1 z-[100] bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-400 shadow-sm"
        />
      )}
    </AnimatePresence>
  );
}

/**
 * Realistic Skeleton matching DoctorCard layout (zero layout shift).
 */
export function DoctorCardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm flex flex-col"
        >
          <div className="h-1 w-full bg-base-300" />
          <div className="p-5 flex gap-4">
            <div className="skeleton w-20 h-20 rounded-2xl shrink-0" />
            <div className="flex-1 space-y-2.5 pt-1">
              <div className="skeleton h-4 w-3/4 rounded-md" />
              <div className="skeleton h-4 w-1/3 rounded-full" />
              <div className="skeleton h-3 w-2/3 rounded-md" />
            </div>
          </div>
          <div className="px-5 pb-4 space-y-2">
            <div className="skeleton h-3 w-full rounded-md" />
            <div className="skeleton h-3 w-4/5 rounded-md" />
            <div className="skeleton h-3 w-1/2 rounded-md mt-2" />
          </div>
          <div className="px-5 py-3.5 bg-base-200/60 border-t border-base-300 flex items-center justify-between">
            <div className="space-y-1">
              <div className="skeleton h-2.5 w-16 rounded" />
              <div className="skeleton h-5 w-12 rounded" />
            </div>
            <div className="skeleton h-8 w-24 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Realistic Skeleton matching Department / Specialty cards.
 */
export function DepartmentCardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-base-100 border border-base-300 rounded-2xl p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-start gap-4">
            <div className="skeleton w-12 h-12 rounded-2xl shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/2 rounded" />
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-3 w-4/5 rounded" />
            </div>
          </div>
          <div className="pt-3 border-t border-base-200 flex justify-between">
            <div className="skeleton h-3 w-28 rounded" />
            <div className="skeleton h-3 w-14 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton for KPI Stat Cards in Dashboards.
 */
export function StatCardsSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton w-6 h-6 rounded-lg" />
          </div>
          <div className="skeleton h-8 w-20 rounded-lg" />
        </div>
      ))}
    </div>
  );
}

/**
 * Clean Table/List Skeleton for Appointments, Payments, Users, and Schedule tables.
 */
export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm space-y-3">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-b border-base-200 last:border-none"
        >
          <div className="space-y-2 flex-1">
            <div className="skeleton h-4 w-48 rounded" />
            <div className="skeleton h-3 w-72 max-w-full rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="skeleton h-6 w-20 rounded-full" />
            <div className="skeleton h-8 w-24 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
