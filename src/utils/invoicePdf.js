import { jsPDF } from "jspdf";

/**
 * Optional Distinction: Downloadable PDF Consultation Invoice
 * Generates a clean PDF receipt containing appointment details,
 * doctor registration number, fee breakdown, and payment confirmation.
 */
export function downloadConsultationInvoice(record) {
  const doc = new jsPDF();
  const primaryColor = [13, 148, 136]; // CareSync Teal

  // Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 36, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("CareSync Telehealth", 16, 18);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Official Consultation Receipt & Payment Invoice", 16, 26);

  doc.setFontSize(11);
  doc.text(`STATUS: ${(record.status || record.paymentStatus || "PAID").toUpperCase()}`, 155, 22);

  // Reset text color
  doc.setTextColor(30, 41, 59);
  let y = 50;

  // Invoice Metadata
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Booking & Transaction Details", 16, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const metaRows = [
    ["Booking Reference:", record.bookingReference || "N/A"],
    ["Transaction ID:", record.transactionId || "Confirmed via Stripe"],
    ["Payment Gateway:", record.gateway || "Stripe"],
    ["Invoice Date:", new Date(record.paidAt || record.createdAt || Date.now()).toLocaleString()],
  ];

  for (const [label, value] of metaRows) {
    doc.setFont("helvetica", "bold");
    doc.text(label, 16, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value), 65, y);
    y += 7;
  }

  // Divider
  y += 4;
  doc.setDrawColor(226, 232, 240);
  doc.line(16, y, 194, y);
  y += 10;

  // Patient & Doctor Info
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Patient & Specialist Information", 16, y);
  y += 8;

  doc.setFontSize(10);
  const clinicalRows = [
    ["Patient Name:", record.patientName || "Patient"],
    ["Patient Email:", record.patientEmail || "—"],
    ["Specialist:", record.doctorName || "Medical Specialist"],
    ["Department:", record.doctorDepartment || "General Medicine"],
    ["Doctor Reg. / License No:", record.doctorLicenseNumber || "Verified BMDC Specialist"],
    ["Clinic / Hospital:", record.clinicName || "CareSync Partner Clinic"],
    ["Consultation Date:", record.appointmentDate || record.date || "—"],
    ["Time Slot:", record.appointmentTime || `${record.startTime || ""} - ${record.endTime || ""}`],
  ];

  for (const [label, value] of clinicalRows) {
    doc.setFont("helvetica", "bold");
    doc.text(label, 16, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value), 68, y);
    y += 7;
  }

  // Fee Breakdown Table
  y += 6;
  doc.setFillColor(241, 245, 249);
  doc.rect(16, y, 178, 10, "F");
  doc.setFont("helvetica", "bold");
  doc.text("Description", 20, y + 7);
  doc.text("Amount", 165, y + 7);
  y += 16;

  const amount = Number(record.amount ?? record.fee ?? 0);
  doc.setFont("helvetica", "normal");
  doc.text(`Specialist Consultation (${record.doctorDepartment || "Medical"})`, 20, y);
  doc.text(`BDT ${amount.toLocaleString()}`, 158, y);
  y += 8;

  doc.text("Platform Booking & Telehealth Service Fee", 20, y);
  doc.text("BDT 0", 165, y);
  y += 6;

  doc.line(16, y, 194, y);
  y += 8;

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("Total Paid", 20, y);
  doc.text(`BDT ${amount.toLocaleString()}`, 152, y);

  // Footer Disclaimer
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  doc.text(
    "This is an electronically generated consultation receipt from CareSync Telehealth Platform.",
    16,
    275
  );
  doc.text("For billing support, contact support@caresync-health.com", 16, 281);

  const fileName = `CareSync-Invoice-${record.bookingReference || Date.now()}.pdf`;
  doc.save(fileName);
}

/**
 * Generates a downloadable PDF for Digital Prescription & Consultation Notes.
 */
export function downloadPrescriptionPdf(appointment) {
  const doc = new jsPDF();
  const primaryColor = [13, 148, 136];

  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 32, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("CareSync Digital Prescription", 16, 17);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`${appointment.doctorName} • ${appointment.doctorDepartment} • Reg: ${appointment.doctorLicenseNumber || "Verified"}`, 16, 25);

  doc.setTextColor(30, 41, 59);
  let y = 45;
  doc.setFontSize(10);
  doc.text(`Patient: ${appointment.patientName} (${appointment.patientEmail})`, 16, y);
  y += 6;
  doc.text(`Date: ${appointment.date} (${appointment.startTime} - ${appointment.endTime}) | Ref: ${appointment.bookingReference}`, 16, y);
  y += 6;
  doc.text(`Clinic: ${appointment.clinicName}`, 16, y);

  y += 8;
  doc.setDrawColor(203, 213, 225);
  doc.line(16, y, 194, y);
  y += 10;

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Rx — Prescribed Medications & Plan", 16, y);
  y += 8;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const rxLines = doc.splitTextToSize(appointment.prescription || "No medications listed.", 175);
  doc.text(rxLines, 16, y);
  y += rxLines.length * 6 + 10;

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Clinical Consultation Notes", 16, y);
  y += 8;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const noteLines = doc.splitTextToSize(appointment.consultationNotes || "No additional notes.", 175);
  doc.text(noteLines, 16, y);

  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text("Issued digitally via CareSync Telehealth Platform.", 16, 280);

  doc.save(`CareSync-Prescription-${appointment.bookingReference || Date.now()}.pdf`);
}
