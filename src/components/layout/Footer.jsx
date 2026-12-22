import Link from "next/link";
import { HeartPulse, ShieldCheck, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-base-200 border-t border-base-300 text-base-content mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold">
                Care<span className="text-teal-600">Sync</span>
              </span>
            </Link>
            <p className="text-sm text-base-content/70 leading-relaxed">
              Connecting patients with verified medical specialists, transparent consultation slots,
              and intelligent AI health triage for accessible digital care.
            </p>
            <div className="flex items-center gap-2 text-xs text-teal-600 font-medium">
              <ShieldCheck className="w-4 h-4" />
              Verified BMDC & Licensed Clinics
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-3">Platform</h3>
            <ul className="space-y-2 text-sm text-base-content/75">
              <li><Link href="/specialists" className="hover:text-teal-600">Find Specialists</Link></li>
              <li><Link href="/clinics" className="hover:text-teal-600">Clinics & Departments</Link></li>
              <li><Link href="/how-it-works" className="hover:text-teal-600">How CareSync Works</Link></li>
              <li><Link href="/ai-assistant" className="hover:text-teal-600">AI Health Assistant</Link></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-base-content/75">
              <li><Link href="/about" className="hover:text-teal-600">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-teal-600">Contact & Support</Link></li>
              <li><Link href="/register" className="hover:text-teal-600">Join as a Specialist</Link></li>
              <li><Link href="/login" className="hover:text-teal-600">Patient Portal</Link></li>
            </ul>
          </div>

          {/* Contact & Social (Modern X Logo) */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider mb-3">Connect</h3>
            <div className="space-y-1.5 text-sm text-base-content/75">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-600" />
                24/7 Helpline: +880 9612-880900
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-600" />
                support@caresync-health.com
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {/* Modern X Logo */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="CareSync on X"
                className="w-9 h-9 rounded-lg bg-base-100 border border-base-300 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="CareSync on LinkedIn"
                className="w-9 h-9 rounded-lg bg-base-100 border border-base-300 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="CareSync on Facebook"
                className="w-9 h-9 rounded-lg bg-base-100 border border-base-300 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Health Disclaimer & Copyright */}
        <div className="mt-10 pt-6 border-t border-base-300 space-y-3">
          <p className="text-xs text-base-content/65 bg-base-100 border border-base-300 rounded-xl p-3.5 leading-relaxed">
            <strong>Medical Health Disclaimer:</strong> CareSync facilitates appointment scheduling
            with licensed healthcare specialists and provides AI-assisted triage for informational
            purposes only. AI suggestions do not constitute medical diagnosis or treatment. In case
            of a medical emergency, call your local emergency number immediately.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-base-content/60">
            <p>© {new Date().getFullYear()} CareSync Telehealth Platform. All rights reserved.</p>
            <p>Secure Payments powered by Stripe • Verified Specialist Network</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
