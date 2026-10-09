
function PriorityBadge({ priority }) {
  const styles = {
    CRITICAL: "bg-red-50 text-red-600",
    HIGH: "bg-orange-50 text-orange-600",
    MEDIUM: "bg-yellow-50 text-yellow-700",
    LOW: "bg-green-50 text-green-700",
  };

  const label =
    priority.charAt(0) + priority.slice(1).toLowerCase();

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[priority] || "bg-[#f1f1f1] text-muted"
      }`}
    >
      {label}
    </span>
  );
}

export default PriorityBadge;