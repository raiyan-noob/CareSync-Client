import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TopRouteProgress } from "@/components/common/LoadingUI";
import "./globals.css";

export const metadata = {
  title: "CareSync — Next-Gen Telehealth & Specialist Care Booking Platform",
  description:
    "Connect with verified medical specialists, get AI-guided health triage, and book in-person or video consultations with instant Stripe payment confirmation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="font-sans min-h-screen flex flex-col">
        <ThemeProvider>
          <AuthProvider>
            <TopRouteProgress />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster position="top-right" richColors closeButton />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
