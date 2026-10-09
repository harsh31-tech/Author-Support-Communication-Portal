
function StatusBadge({ status }) {
  const styles = {
    OPEN: "bg-blue-soft text-blue",
    IN_PROGRESS: "bg-[#f1edfa] text-[#6b568a]",
    RESOLVED: "bg-leaf-soft text-leaf",
    CLOSED: "bg-[#f1f1f1] text-muted",
  };

  const label =
    status === "IN_PROGRESS"
      ? "In Progress"
      : status.charAt(0) + status.slice(1).toLowerCase();

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[status] || "bg-[#f1f1f1] text-muted"
      }`}
    >
      {label}
    </span>
  );
}

export default StatusBadge;