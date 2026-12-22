"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Stethoscope, ArrowRight, ShieldCheck } from "lucide-react";
import { apiRequest } from "@/lib/api";

const PARTNER_CLINICS = [
  {
    name: "HeartCare Medical Center",
    city: "Dhaka",
    specialty: "Cardiology & Vascular Diagnostics",
    accreditation: "ISO 9001 Clinical Excellence",
  },
  {
    name: "NeuroPlus Specialist Clinic",
    city: "Dhaka",
    specialty: "Neurology, EEG & Sleep Medicine",
    accreditation: "Verified Telehealth Partner",
  },
  {
    name: "LittleSteps Children's Hospital",
    city: "Chattogram",
    specialty: "Pediatrics & Immunization Center",
    accreditation: "Child-Friendly Care Certified",
  },
  {
    name: "DermaCare Skin & Laser Center",
    city: "Dhaka",
    specialty: "Clinical & Cosmetic Dermatology",
    accreditation: "Board-Certified Dermatologists",
  },
  {
    name: "ActiveMotion Orthopedic Clinic",
    city: "Sylhet",
    specialty: "Orthopedics & Sports Rehabilitation",
    accreditation: "Modern Physiotherapy Unit",
  },
  {
    name: "Medwell Diagnostics & Clinic",
    city: "Dhaka",
    specialty: "Internal Medicine & Full Lab Panels",
    accreditation: "24/7 Digital Report Delivery",
  },
];

export default function ClinicsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/departments")
      .then((res) => setDepartments(res.departments || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
          Healthcare Network
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Clinics & Medical Departments</h1>
        <p className="text-sm text-base-content/70">
          Browse accredited specialist departments and partner clinics across our telehealth network.
        </p>
      </div>

      {/* Medical Departments from MongoDB */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Stethoscope className="w-6 h-6 text-teal-600" />
          Clinical Departments
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-44 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {departments.map((dept) => (
              <div
                key={dept._id}
                className="bg-base-100 border border-base-300 rounded-2xl p-6 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">{dept.name}</h3>
                    <span className="badge bg-teal-600/10 text-teal-700 border-none font-semibold">
                      {dept.doctorCount || 0} Doctors
                    </span>
                  </div>
                  <p className="text-sm text-base-content/70">{dept.description}</p>
                  {dept.commonConditions?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {dept.commonConditions.map((c) => (
                        <span key={c} className="badge badge-outline badge-xs py-2">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href={`/specialists?department=${encodeURIComponent(dept.name)}`}
                  className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl mt-5 w-full"
                >
                  View {dept.name} Specialists <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Partner Medical Centers */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="w-6 h-6 text-teal-600" />
          Verified Partner Clinics & Diagnostic Centers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PARTNER_CLINICS.map((clinic) => (
            <div
              key={clinic.name}
              className="bg-base-100 border border-base-300 rounded-2xl p-6 space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-base">{clinic.name}</h3>
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
              </div>
              <p className="text-xs text-teal-600 font-semibold">{clinic.specialty}</p>
              <div className="flex items-center justify-between text-xs text-base-content/70 pt-2 border-t border-base-200">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                  {clinic.city}
                </span>
                <span>{clinic.accreditation}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
