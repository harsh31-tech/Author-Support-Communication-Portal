
const  StatusBadge = ({ status }) =>{
  const styles = {
    OPEN: "bg-blue-soft text-blue",
    IN_PROGRESS: "bg-[#f1edfa] text-[#6b568a]",
    RESOLVED: "bg-leaf-soft text-leaf",
    CLOSED: "bg-[#f1f1f1] text-muted",
  };

  const labels = {
    OPEN: "Open",
    IN_PROGRESS: "In Progress",
    RESOLVED: "Resolved",
    CLOSED: "Closed",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
        styles[status] || "bg-[#f1f1f1] text-muted"
      }`}
    >
      {labels[status] || status}
    </span>
  );
}

export default StatusBadge
