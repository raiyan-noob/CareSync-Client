"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Building2, Heart, MapPin, Star, BriefcaseMedical, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

/**
 * Reusable Specialist Card with smooth Framer Motion hover lift,
 * animated accent bar, consistent card height, and spring heart button.
 */
export default function DoctorCard({ doctor }) {
  const { user, savedDoctorIds, toggleSavedDoctor } = useAuth();
  const isSaved = savedDoctorIds.includes(doctor._id);

  async function handleToggleSave(e) {
    e.preventDefault();
    e.stopPropagation();
    await toggleSavedDoctor(doctor._id);
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative bg-base-100 border border-base-300 hover:border-teal-500/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-teal-600/10 transition-colors flex flex-col h-full"
    >
      {/* Subtle animated gradient accent line along the top edge */}
      <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity" />

      {/* Top Row: Avatar + Basic Info */}
      <div className="p-5 flex gap-4 items-start">
        <div className="relative shrink-0">
          <img
            src={
              doctor.avatar ||
              "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80"
            }
            alt={doctor.name}
            className="w-20 h-20 rounded-2xl object-cover border border-base-300 group-hover:scale-105 transition-transform duration-300"
          />
          {doctor.isVerified && (
            <span
              title="Verified Specialist"
              className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-base-100 border border-base-300 flex items-center justify-center shadow-xs"
            >
              <BadgeCheck className="w-4 h-4 text-teal-600" />
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-bold text-base truncate group-hover:text-teal-600 transition-colors">
                {doctor.name}
              </h3>
              <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-600/10 text-teal-600 mt-1">
                {doctor.department}
              </span>
            </div>

            {(!user || user.role === "patient") && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.8 }}
                whileHover={{ scale: 1.12 }}
                onClick={handleToggleSave}
                title={isSaved ? "Remove from Wishlist" : "Save Specialist"}
                className={`btn btn-ghost btn-circle btn-xs shrink-0 ${
                  isSaved ? "text-rose-500" : "text-base-content/50 hover:text-rose-500"
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-500" : ""}`} />
              </motion.button>
            )}
          </div>

          <p className="text-xs text-base-content/70 line-clamp-1 mt-1.5">{doctor.qualifications}</p>

          <div className="flex items-center gap-3 mt-2 text-xs text-base-content/75">
            <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {Number(doctor.rating || 4.8).toFixed(1)}
              <span className="text-base-content/50 font-normal">({doctor.reviewCount || 0})</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <BriefcaseMedical className="w-3.5 h-3.5 text-teal-600" />
              {doctor.experienceYears} yrs exp
            </span>
          </div>
        </div>
      </div>

      {/* Middle Details */}
      <div className="px-5 pb-4 space-y-2 flex-1">
        <p className="text-xs text-base-content/75 line-clamp-2 min-h-[32px]">{doctor.bio}</p>

        <div className="space-y-1 pt-1 text-xs text-base-content/70">
          <p className="flex items-center gap-1.5 truncate">
            <Building2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span className="truncate">{doctor.clinicName}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>{doctor.location}</span>
          </p>
        </div>
      </div>

      {/* Footer Price + Action */}
      <div className="px-5 py-3.5 bg-base-200/60 border-t border-base-300 flex items-center justify-between gap-3">
        <div>
          <span className="text-[11px] text-base-content/60 block">Consultation Fee</span>
          <span className="text-lg font-extrabold text-teal-600">৳{Number(doctor.consultationFee).toLocaleString()}</span>
        </div>
        <Link
          href={`/specialists/${doctor._id}`}
          className="btn btn-sm rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white border-none px-4 gap-1 shadow-xs"
        >
          Book Now
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
