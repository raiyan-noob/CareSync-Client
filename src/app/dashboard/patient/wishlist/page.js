"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import PatientLayout from "@/components/dashboard/patient/PatientLayout";
import DoctorCard from "@/components/specialists/DoctorCard";
import { apiRequest } from "@/lib/api";

export default function PatientWishlistPage() {
  const [savedDoctors, setSavedDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/users/wishlist")
      .then((res) => setSavedDoctors(res.savedDoctors || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            Saved Specialists (Wishlist)
          </h1>
          <p className="text-sm text-base-content/70">
            Quickly revisit and book your bookmarked medical specialists.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="skeleton h-60 rounded-2xl" />
            <div className="skeleton h-60 rounded-2xl" />
          </div>
        ) : savedDoctors.length === 0 ? (
          <div className="bg-base-100 border border-base-300 rounded-2xl p-10 text-center space-y-3">
            <p className="font-bold">No saved specialists yet</p>
            <p className="text-xs text-base-content/70">
              Click the heart icon on any specialist card to save them for quick booking.
            </p>
            <Link
              href="/specialists"
              className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl"
            >
              Explore Specialists
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {savedDoctors.map((doc) => (
              <DoctorCard key={doc._id} doctor={doc} />
            ))}
          </div>
        )}
      </div>
    </PatientLayout>
  );
}
