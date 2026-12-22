"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  HeartPulse,
  Brain,
  Baby,
  Sparkles,
  Bone,
  Stethoscope,
  CalendarClock,
  CreditCard,
  Video,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import DoctorCard from "@/components/specialists/DoctorCard";

const DEPARTMENT_ICONS = {
  HeartPulse,
  Brain,
  Baby,
  Sparkles,
  Bone,
  Stethoscope,
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Find Doctor",
    desc: "Filter verified specialists by department, city, fee, or ask our AI Health Assistant.",
    icon: Search,
  },
  {
    step: "02",
    title: "Pick Slot",
    desc: "Inspect live doctor availability and reserve a collision-free Online or In-Person slot.",
    icon: CalendarClock,
  },
  {
    step: "03",
    title: "Instant Payment",
    desc: "Complete secure Stripe checkout and download your verified PDF consultation invoice.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Get Consultation",
    desc: "Meet your specialist, receive a digital prescription, and access clinical notes anytime.",
    icon: Video,
  },
];

const TRUST_METRICS = [
  { value: "10,000+", label: "Consultations Completed" },
  { value: "98.4%", label: "Patient Satisfaction" },
  { value: "150+", label: "Verified Specialists" },
  { value: "24/7", label: "AI Triage Guidance" },
];

const TESTIMONIALS = [
  {
    name: "Ayesha Siddiqua",
    role: "Cardiology Patient • Dhaka",
    quote:
      "I used the CareSync AI Health Assistant for recurring blood pressure spikes. It guided me straight to Dr. Nadia Rahman, and I had a confirmed video slot within 2 minutes!",
    rating: 5,
  },
  {
    name: "Rafiqul Islam",
    role: "Orthopedics Patient • Sylhet",
    quote:
      "No more guessing clinic schedules or waiting in long queues. Transparent consultation fees, instant Stripe receipts, and downloadable digital prescriptions make CareSync effortless.",
    rating: 5,
  },
  {
    name: "Mehnaz Karim",
    role: "Pediatrics Parent • Chattogram",
    quote:
      "Booking a pediatric specialist for our daughter took less than a minute. Having all past prescriptions and consultation notes neatly organized in one dashboard is a lifesaver.",
    rating: 5,
  },
];

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [cityQuery, setCityQuery] = useState("");
  const [featuredDoctors, setFeaturedDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [docRes, deptRes] = await Promise.all([
          apiRequest("/doctors?featured=true&limit=6"),
          apiRequest("/departments"),
        ]);
        setFeaturedDoctors(docRes.doctors || []);
        setDepartments(deptRes.departments || []);
      } catch (error) {
        console.error("Home data load error:", error);
      } finally {
        setLoadingData(false);
      }
    }
    loadHomeData();
  }, []);

  function handleHeroSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (cityQuery.trim()) params.set("location", cityQuery.trim());
    router.push(`/specialists?${params.toString()}`);
  }

  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-teal-200 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                Verified Specialists • Guaranteed Slots • AI Triage
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Specialist Healthcare,{" "}
                <span className="text-teal-300">Booked in Seconds.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                Explore licensed medical specialists with transparent fees, consult our built-in
                AI Health Assistant for symptom guidance, and confirm your Online or In-Person visit
                instantly.
              </p>

              {/* Quick Specialist Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-base-100 text-base-content p-2 rounded-2xl shadow-xl grid grid-cols-1 sm:grid-cols-12 gap-2 max-w-2xl"
              >
                <div className="sm:col-span-5 flex items-center gap-2 px-3 py-2 rounded-xl bg-base-200/70">
                  <Search className="w-4 h-4 text-teal-600 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Specialty, doctor, or symptom..."
                    className="bg-transparent w-full text-sm outline-none"
                  />
                </div>
                <div className="sm:col-span-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-base-200/70">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                  <input
                    type="text"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder="City (e.g. Dhaka)"
                    className="bg-transparent w-full text-sm outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="sm:col-span-3 btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl font-semibold"
                >
                  Search
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
                <Link
                  href="/ai-assistant"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Try AI Symptom Triage
                </Link>
                <Link
                  href="/specialists"
                  className="inline-flex items-center gap-1.5 text-teal-200 hover:text-white font-medium"
                >
                  Browse All Doctors <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Hero Right Feature Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900/40 p-5 space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80"
                  alt="CareSync digital telehealth consultation"
                  className="w-full h-64 object-cover rounded-2xl"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/10 backdrop-blur rounded-xl p-3.5">
                    <div className="flex items-center gap-2 text-teal-300 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Zero Double-Booking
                    </div>
                    <p className="text-xs text-slate-200 mt-1">
                      Real-time slot collision protection across all clinics.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-xl p-3.5">
                    <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
                      <Sparkles className="w-4 h-4" />
                      Gemini AI Triage
                    </div>
                    <p className="text-xs text-slate-200 mt-1">
                      Matches your symptoms to the right medical department.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC SECTION 2: BROWSE BY DEPARTMENT / SPECIALTY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Medical Specialties
            </span>
            <h2 className="text-3xl font-extrabold mt-1">Browse by Department</h2>
            <p className="text-sm text-base-content/70 mt-1">
              Select a specialty to explore verified specialists and open consultation times.
            </p>
          </div>
          <Link href="/clinics" className="btn btn-outline btn-sm rounded-xl gap-1.5 self-start">
            All Clinics & Departments <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept) => {
            const IconComponent = DEPARTMENT_ICONS[dept.icon] || Stethoscope;
            return (
              <Link
                key={dept._id}
                href={`/specialists?department=${encodeURIComponent(dept.name)}`}
                className="group bg-base-100 border border-base-300 rounded-2xl p-5 hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-600/10 text-teal-600 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-base group-hover:text-teal-600 transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-base-content/70 mt-1 line-clamp-2">
                      {dept.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-base-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-teal-600">
                    {dept.doctorCount || 0} Verified Specialist{dept.doctorCount === 1 ? "" : "s"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-base-content/60 group-hover:text-teal-600">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. DYNAMIC SECTION 1: FEATURED MEDICAL SPECIALISTS */}
      <section className="bg-base-200/60 border-y border-base-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                Top-Rated Doctors
              </span>
              <h2 className="text-3xl font-extrabold mt-1">Featured Medical Specialists</h2>
              <p className="text-sm text-base-content/70 mt-1">
                Verified physicians fetched live from our MongoDB network with open booking slots.
              </p>
            </div>
            <Link
              href="/specialists"
              className="btn btn-sm rounded-xl bg-teal-600 hover:bg-teal-700 text-white border-none gap-1.5 self-start"
            >
              View All Specialists <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingData ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton h-64 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredDoctors.map((doc) => (
                <DoctorCard key={doc._id} doctor={doc} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. EXTRA SECTION 1: HOW CARESYNC WORKS (4-STEP WORKFLOW) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
            Simple 4-Step Workflow
          </span>
          <h2 className="text-3xl font-extrabold mt-1">How CareSync Works</h2>
          <p className="text-sm text-base-content/70 mt-2">
            From symptom discovery to digital prescription, every step is transparent and secure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-base-100 border border-base-300 rounded-2xl p-6 relative flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-base-content/15">{item.step}</span>
                  </div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm text-base-content/70 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. EXTRA SECTION 2: TRUST METRICS & PATIENT FEEDBACK SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-3xl bg-gradient-to-r from-teal-700 to-emerald-800 text-white p-8 lg:p-12 shadow-lg">
          {/* Metrics Banner */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/15">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">{metric.value}</p>
                <p className="text-xs sm:text-sm text-teal-100 mt-1">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonial Slider */}
          <div className="pt-8 max-w-3xl mx-auto text-center space-y-5">
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: currentTestimonial.rating }).map((_, idx) => (
                <Star key={idx} className="w-5 h-5 fill-amber-300 text-amber-300" />
              ))}
            </div>

            <blockquote className="text-lg sm:text-xl font-medium leading-relaxed text-white">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>

            <div>
              <p className="font-bold text-base">{currentTestimonial.name}</p>
              <p className="text-xs text-teal-200">{currentTestimonial.role}</p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="btn btn-circle btn-sm bg-white/15 hover:bg-white/25 text-white border-none"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View testimonial ${idx + 1}`}
                    onClick={() => setTestimonialIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === testimonialIndex ? "w-7 bg-white" : "w-2 bg-white/40"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="btn btn-circle btn-sm bg-white/15 hover:bg-white/25 text-white border-none"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
