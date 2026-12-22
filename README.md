# CareSync Client — Next.js Telehealth Web Application

Frontend application for **CareSync — Next-Gen Telehealth & Specialist Care Booking Platform**, built with Next.js (App Router), Tailwind CSS v4, DaisyUI, Framer Motion, BetterAuth, Sonner, Lucide React, and jsPDF.

## Live Deployment

- **Live Site URL:** `https://caresync-health.vercel.app` *(update with your Vercel deployment link)*

## Test Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@caresync.com` | `Admin@1234` |
| **Doctor / Operator** | `doctor@caresync.com` | `Doctor@1234` |
| **Patient** | `patient@caresync.com` | `Patient@1234` |

## Key Features

- **Modern Healthcare UI**: Responsive layout with persistent Light/Dark mode toggle, Framer Motion animations, Sonner toast notifications (zero browser alerts), and consistent card heights.
- **Authentication**: BetterAuth email/password + Google OAuth login, password strength validation (min 6 chars, 1 uppercase, 1 lowercase), role selection (`Patient` / `Doctor`), and persistent private routes across reloads.
- **Specialist Search & Booking**: Multi-field filtering (department, city, min/max fee, sort, pagination), doctor detail page with live available slots, and Stripe Checkout booking.
- **CareSync AI Health Assistant**: Interactive symptom triage chat with department recommendations, safety disclaimer, and direct cards to verified specialists.
- **Role-Based Dashboards**:
  - `/dashboard/patient` — Appointments, cancel pending visits, view/download digital prescriptions, payment history with downloadable PDF invoices, and Saved Specialists wishlist.
  - `/dashboard/operator` — Specialist profile & license upload (ImgBB), schedule & slot manager, patient consultation queue, and MongoDB aggregation earnings analytics.
  - `/dashboard/admin` — Doctor license inspection & verification, user role management, department management, Stripe transaction audit, and platform revenue analytics.
- **Profile Management**: Update personal info and upload profile avatars via ImgBB API.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure your environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build && npm start
   ```
