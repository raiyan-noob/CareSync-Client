import Link from "next/link";
import { Search, CalendarClock, CreditCard, Video, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Find the Right Specialist (or Ask AI)",
    desc: "Filter verified doctors by specialty, city, or consultation fee. Not sure which department you need? Describe your symptoms to the CareSync AI Health Assistant for instant department recommendations.",
    icon: Search,
  },
  {
    number: "02",
    title: "Pick a Guaranteed Slot",
    desc: "Inspect real-time doctor availability for both Online Video and In-Person clinic visits. Our slot collision engine ensures zero double-bookings.",
    icon: CalendarClock,
  },
  {
    number: "03",
    title: "Complete Secure Stripe Payment",
    desc: "Confirm your booking with transparent upfront pricing via Stripe. Receive an instant booking reference and downloadable PDF consultation invoice.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Attend Consultation & Download Prescription",
    desc: "Meet your specialist online or in-clinic. Once completed, access your digital prescription and consultation notes right inside your Patient Dashboard.",
    icon: Video,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
          Patient & Doctor Guide
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">How CareSync Works</h1>
        <p className="text-sm text-base-content/70">
          Designed for speed, clinical trust, and clarity from initial triage to follow-up care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-3xl font-extrabold text-base-content/15">{step.number}</span>
              </div>
              <h2 className="text-xl font-bold">{step.title}</h2>
              <p className="text-sm text-base-content/75 leading-relaxed">{step.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Role Summary Banner */}
      <div className="bg-base-200/70 border border-base-300 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600">
            <ShieldCheck className="w-4 h-4" />
            Ready to experience modern telehealth?
          </div>
          <h2 className="text-2xl font-extrabold">Start Your Care Journey Today</h2>
          <p className="text-sm text-base-content/70">
            Book a verified medical specialist in minutes or chat with our AI Health Assistant first.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/ai-assistant"
            className="btn btn-outline rounded-xl gap-2"
          >
            <Sparkles className="w-4 h-4 text-teal-600" /> AI Assistant
          </Link>
          <Link
            href="/specialists"
            className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-2"
          >
            Find Specialists <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
