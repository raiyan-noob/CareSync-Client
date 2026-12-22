export default function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-amber-100 text-amber-800 border-amber-200",
    Confirmed: "bg-teal-100 text-teal-800 border-teal-200",
    "In-Progress": "bg-sky-100 text-sky-800 border-sky-200",
    Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Cancelled: "bg-rose-100 text-rose-800 border-rose-200",
    Paid: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Unpaid: "bg-amber-100 text-amber-800 border-amber-200",
    Failed: "bg-rose-100 text-rose-800 border-rose-200",
    approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    rejected: "bg-rose-100 text-rose-800 border-rose-200",
    active: "bg-emerald-100 text-emerald-800 border-emerald-200",
    suspended: "bg-rose-100 text-rose-800 border-rose-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${
        styles[status] || "bg-base-200 text-base-content border-base-300"
      }`}
    >
      {status}
    </span>
  );
}
