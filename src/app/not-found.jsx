import Link from "next/link";
import { HeartPulse, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-teal-600/10 text-teal-600 flex items-center justify-center">
        <HeartPulse className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-extrabold">Page Not Found</h1>
      <p className="text-sm text-base-content/70 max-w-md">
        The CareSync page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="btn bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-2"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Home
      </Link>
    </div>
  );
}
