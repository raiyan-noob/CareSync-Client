"use client";

import Link from "next/link";
import { BadgeCheck, Building2, Heart, MapPin, Star, BriefcaseMedical } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

/**
 * Reusable Specialist Card with consistent height, verified badge, and wishlist toggle.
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
    <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full">
      {/* Top Row: Avatar + Basic Info */}
      <div className="p-5 flex gap-4 items-start">
        <img
          src={
            doctor.avatar ||
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80"
          }
          alt={doctor.name}
          className="w-20 h-20 rounded-2xl object-cover border border-base-300 shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-base truncate">{doctor.name}</h3>
                {doctor.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-teal-600 shrink-0" title="Verified Specialist" />
                )}
              </div>
              <p className="text-xs font-semibold text-teal-600 mt-0.5">{doctor.department}</p>
            </div>

            {(!user || user.role === "patient") && (
              <button
                type="button"
                onClick={handleToggleSave}
                title={isSaved ? "Remove from Wishlist" : "Save Specialist"}
                className={`btn btn-ghost btn-circle btn-xs shrink-0 ${
                  isSaved ? "text-rose-500" : "text-base-content/50 hover:text-rose-500"
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-500" : ""}`} />
              </button>
            )}
          </div>

          <p className="text-xs text-base-content/70 line-clamp-1 mt-1">{doctor.qualifications}</p>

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
          <span className="text-lg font-extrabold text-teal-600">${doctor.consultationFee}</span>
        </div>
        <Link
          href={`/specialists/${doctor._id}`}
          className="btn btn-sm rounded-xl bg-teal-600 hover:bg-teal-700 text-white border-none px-4"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
