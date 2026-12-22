"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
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
  Activity,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import DoctorCard from "@/components/specialists/DoctorCard";
import {
  AmbientBackground,
  AnimatedCounter,
  FadeInUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import {
  DepartmentCardSkeleton,
  DoctorCardSkeleton,
} from "@/components/common/LoadingUI";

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
  const [pauseSlider, setPauseSlider] = useState(false);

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

  // Auto-advance testimonial slider smoothly unless user hovers
  useEffect(() => {
    if (pauseSlider) return;
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [pauseSlider]);

  function handleHeroSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (cityQuery.trim()) params.set("location", cityQuery.trim());
    router.push(`/specialists?${params.toString()}`);
  }

  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <div className="relative">
      {/* 1. ANIMATED HERO SECTION WITH AMBIENT ORBS & FLOATING STATUS CARDS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-emerald-950 text-white">
        <AmbientBackground variant="hero" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 text-xs font-semibold shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Verified Specialists • Guaranteed Slots • Gemini AI Triage
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Specialist Healthcare,{" "}
                <span className="bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-200 bg-clip-text text-transparent">
                  Booked in Seconds.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed">
                Explore licensed medical specialists with transparent fees, consult our built-in
                AI Health Assistant for symptom guidance, and confirm your Online or In-Person visit
                instantly.
              </p>

              {/* Quick Specialist Search Bar */}
              <motion.form
                onSubmit={handleHeroSearch}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.45 }}
                className="bg-base-100/95 backdrop-blur-md text-base-content p-2 rounded-2xl shadow-2xl shadow-black/25 grid grid-cols-1 sm:grid-cols-12 gap-2 max-w-2xl border border-white/20"
              >
                <div className="sm:col-span-5 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-base-200/80">
                  <Search className="w-4 h-4 text-teal-600 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Specialty, doctor, or symptom..."
                    className="bg-transparent w-full text-sm outline-none"
                  />
                </div>
                <div className="sm:col-span-4 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-base-200/80">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                  <input
                    type="text"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder="City (e.g. Dhaka)"
                    className="bg-transparent w-full text-sm outline-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="sm:col-span-3 btn bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white border-none rounded-xl font-semibold shadow-md"
                >
                  Search
                </motion.button>
              </motion.form>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
                <Link
                  href="/ai-assistant"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/15 text-white font-semibold transition-all hover:scale-[1.02]"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Try AI Symptom Triage
                </Link>
                <Link
                  href="/specialists"
                  className="inline-flex items-center gap-1.5 text-teal-200 hover:text-white font-medium group"
                >
                  Browse All Doctors
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Hero Right Visual Card with Floating Motion Pills */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              {/* Floating Live Pill Top-Left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-xl absolute -top-4 -left-4 z-10 border border-teal-100"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-extrabold">98.4% Satisfaction</p>
                  <p className="text-[10px] text-slate-500">10,000+ Verified Visits</p>
                </div>
              </motion.div>

              {/* Main Glass Visual Card */}
              <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-white/10 backdrop-blur-md p-4 space-y-4">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80"
                    alt="CareSync digital telehealth consultation"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-300" />
                      BMDC Verified Network
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      4.9 / 5
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                    <div className="flex items-center gap-2 text-teal-300 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Zero Double-Booking
                    </div>
                    <p className="text-xs text-slate-200 mt-1">
                      Real-time slot collision protection across clinics.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                    <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
                      <Sparkles className="w-4 h-4" />
                      Gemini AI Triage
                    </div>
                    <p className="text-xs text-slate-200 mt-1">
                      Matches your symptoms to the right specialty.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC SECTION 2: BROWSE BY DEPARTMENT / SPECIALTY */}
      <section className="relative overflow-hidden py-16">
        <AmbientBackground variant="page" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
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
          </FadeInUp>

          {loadingData ? (
            <DepartmentCardSkeleton count={6} />
          ) : (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {departments.map((dept) => {
              const IconComponent = DEPARTMENT_ICONS[dept.icon] || Stethoscope;
              return (
                <StaggerItem key={dept._id}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="h-full"
                  >
                    <Link
                      href={`/specialists?department=${encodeURIComponent(dept.name)}`}
                      className="group glass-surface border border-base-300 rounded-2xl p-5 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-600/10 transition-all flex flex-col justify-between h-full"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/15 to-emerald-500/15 text-teal-600 flex items-center justify-center shrink-0 group-hover:from-teal-600 group-hover:to-emerald-600 group-hover:text-white transition-all shadow-xs">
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
                          Explore
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* 3. DYNAMIC SECTION 1: FEATURED MEDICAL SPECIALISTS */}
      <section className="relative bg-base-200/70 border-y border-base-300 py-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-medical-grid text-teal-700/20 opacity-40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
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
              className="btn btn-sm rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white border-none gap-1.5 self-start shadow-sm"
            >
              View All Specialists <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeInUp>

          {loadingData ? (
            <DoctorCardSkeleton count={6} />
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredDoctors.map((doc) => (
                <StaggerItem key={doc._id} className="h-full">
                  <DoctorCard doctor={doc} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* 4. EXTRA SECTION 1: HOW CARESYNC WORKS (4-STEP WORKFLOW) */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <FadeInUp className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
            Simple 4-Step Workflow
          </span>
          <h2 className="text-3xl font-extrabold mt-1">How CareSync Works</h2>
          <p className="text-sm text-base-content/70 mt-2">
            From symptom discovery to digital prescription, every step is transparent and secure.
          </p>
        </FadeInUp>

        <div className="relative">
          {/* Subtle connecting gradient line on desktop */}
          <div
            className="hidden lg:block absolute top-12 left-12 right-12 h-0.5 bg-gradient-to-r from-teal-500/20 via-teal-500/60 to-emerald-500/20 -z-10"
            aria-hidden="true"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.step}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="bg-base-100 border border-base-300 hover:border-teal-500/50 rounded-2xl p-6 relative flex flex-col justify-between shadow-sm hover:shadow-lg transition-all h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-3xl font-extrabold text-teal-600/15">{item.step}</span>
                      </div>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-sm text-base-content/70 mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. EXTRA SECTION 2: ANIMATED TRUST METRICS & SMOOTH TESTIMONIAL SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <FadeInUp>
          <div
            onMouseEnter={() => setPauseSlider(true)}
            onMouseLeave={() => setPauseSlider(false)}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-800 text-white p-8 lg:p-12 shadow-xl"
          >
            <AmbientBackground variant="hero" />

            <div className="relative">
              {/* Dynamic Counting Metrics Banner */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/15">
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-extrabold text-white">
                    <AnimatedCounter target={10000} suffix="+" />
                  </p>
                  <p className="text-xs sm:text-sm text-teal-100 mt-1">Consultations Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-extrabold text-white">
                    <AnimatedCounter target={98.4} suffix="%" decimals={1} />
                  </p>
                  <p className="text-xs sm:text-sm text-teal-100 mt-1">Patient Satisfaction</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-extrabold text-white">
                    <AnimatedCounter target={150} suffix="+" />
                  </p>
                  <p className="text-xs sm:text-sm text-teal-100 mt-1">Verified Specialists</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-extrabold text-white">24/7</p>
                  <p className="text-xs sm:text-sm text-teal-100 mt-1">AI Triage Guidance</p>
                </div>
              </div>

              {/* Smooth Animated Testimonial Slider */}
              <div className="pt-8 max-w-3xl mx-auto text-center space-y-5 min-h-[210px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonialIndex}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="space-y-4"
                  >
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
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIndex(
                        (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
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
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === testimonialIndex ? "w-8 bg-white" : "w-2 bg-white/40"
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
          </div>
        </FadeInUp>
      </section>

      {/* FLOATING DYNAMIC AI TRIAGE SHORTCUT BUTTON */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <motion.div
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/ai-assistant"
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold text-sm shadow-xl shadow-teal-700/30 border border-white/20"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Ask CareSync AI</span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
