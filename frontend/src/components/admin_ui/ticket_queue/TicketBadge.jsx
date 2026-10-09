const badgeStyles = {
  OPEN: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  IN_PROGRESS: "bg-amber-50 text-amber-700 ring-amber-600/20",
  RESOLVED: "bg-blue-50 text-blue-700 ring-blue-600/20",
  CLOSED: "bg-gray-100 text-gray-600 ring-gray-500/20",
  CRITICAL: "bg-red-50 text-red-700 ring-red-600/20",
  HIGH: "bg-orange-50 text-orange-700 ring-orange-600/20",
  MEDIUM: "bg-amber-50 text-amber-700 ring-amber-600/20",
  LOW: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

export const label = (value = "") =>
  value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function TicketBadge({ value }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        badgeStyles[value] || "bg-gray-100 text-gray-600 ring-gray-500/20"
      }`}
    >
      {label(value)}
    </span>
  );
}
