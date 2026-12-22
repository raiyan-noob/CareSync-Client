import { HeartPulse, ShieldCheck, Target, Eye, Award, Building2 } from "lucide-react";

const ADVISORY_TEAM = [
  {
    name: "Prof. Dr. Anwar Hossain",
    role: "Chief Clinical Advisor (Cardiology)",
    bio: "25+ years leading tertiary cardiac care and national digital health quality frameworks.",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80",
  },
  {
    name: "Dr. Sharmin Akhter",
    role: "Director of Telehealth Standards",
    bio: "Specialist in clinical workflow safety, medical credential verification, and patient privacy.",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
  },
  {
    name: "Dr. Rezaul Karim",
    role: "Head of Medical AI Ethics",
    bio: "Ensures our AI Health Assistant delivers responsible, safe, and transparent triage guidance.",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&q=80",
  },
];

const CLINICAL_STANDARDS = [
  {
    title: "100% Credential Verification",
    desc: "Every specialist's medical license and degree certificates are audited by CareSync Admins before listing.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Pricing & Receipts",
    desc: "Zero hidden charges. Patients see upfront consultation fees and receive instant PDF invoices.",
    icon: Award,
  },
  {
    title: "Accredited Partner Clinics",
    desc: "We collaborate with licensed hospitals and diagnostic centers for seamless in-person follow-ups.",
    icon: Building2,
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-600/10 text-teal-600 text-xs font-bold">
          <HeartPulse className="w-4 h-4" />
          About CareSync
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Making Verified Specialist Care Simple, Transparent, and Accessible
        </h1>
        <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
          CareSync bridges the gap between patients and licensed medical specialists through
          guaranteed scheduling, instant payment verification, organized digital prescriptions, and
          intelligent AI-guided triage.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-base-100 border border-base-300 rounded-3xl p-7 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-xl bg-teal-600/10 text-teal-600 flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold">Our Vision</h2>
          <p className="text-sm text-base-content/75 leading-relaxed">
            A healthcare ecosystem where every patient — regardless of city or schedule — can
            connect with a verified specialist in minutes with full clarity on pricing, availability,
            and clinical records.
          </p>
        </div>

        <div className="bg-base-100 border border-base-300 rounded-3xl p-7 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-xl bg-teal-600/10 text-teal-600 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold">Our Mission</h2>
          <p className="text-sm text-base-content/75 leading-relaxed">
            Empower patients with AI-assisted guidance and verified specialist discovery while
            equipping doctors and clinics with smart slot management, digital prescriptions, and
            real-time revenue analytics.
          </p>
        </div>
      </div>

      {/* Core Clinical Standards */}
      <section className="space-y-5">
        <h2 className="text-2xl font-extrabold text-center">Core Clinical Standards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLINICAL_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-2.5"
              >
                <Icon className="w-7 h-7 text-teal-600" />
                <h3 className="font-bold text-base">{item.title}</h3>
                <p className="text-sm text-base-content/70 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Healthcare Advisory Team */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-extrabold">Healthcare Advisory Board</h2>
          <p className="text-sm text-base-content/70">
            Guiding CareSync&apos;s clinical quality, ethics, and telehealth protocols.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ADVISORY_TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-base-100 border border-base-300 rounded-2xl p-6 text-center space-y-3 shadow-sm"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-20 h-20 rounded-2xl object-cover mx-auto border border-base-300"
              />
              <div>
                <h3 className="font-bold text-base">{member.name}</h3>
                <p className="text-xs font-semibold text-teal-600">{member.role}</p>
              </div>
              <p className="text-xs text-base-content/70 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
