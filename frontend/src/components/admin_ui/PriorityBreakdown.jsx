import { Badge } from "./DashboardMetric";

const priorityOrder = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

const priorityTones = {
  CRITICAL: "critical",
  HIGH: "high",
  MEDIUM: "medium",
  LOW: "low",
};

const priorityColors = {
  CRITICAL: "bg-[#ad3636]",
  HIGH: "bg-[#d69a32]",
  MEDIUM: "bg-[#9eaaa3]",
  LOW: "bg-[#a9b7af]",
};

function formatLabel(value = "") {
  return value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function PriorityBreakdown({
  breakdown = [],
  totalTickets = 0,
}) {
  const counts = Object.fromEntries(
    breakdown.map((item) => [item.priority, item._count._all]),
  );

  return (
    <section className="rounded-[10px] border border-[#dfe5e1] bg-white p-5 shadow-sm">
      {" "}
      <h2 className="text-sm font-semibold">Priority breakdown </h2>
      <p className="mt-1 text-[11px] text-[#66716b]">All tickets by priority</p>
      <div className="mt-5 space-y-5">
        {priorityOrder.map((priority) => {
          const count = counts[priority] || 0;
          const pct =
            totalTickets > 0 ? Math.round((count / totalTickets) * 100) : 0;

          return (
            <div key={priority}>
              <div className="mb-2 flex items-center justify-between">
                <Badge tone={priorityTones[priority]}>
                  {formatLabel(priority)}
                </Badge>

                <strong className="text-xs">{count}</strong>
              </div>

              <div className="h-[5px] overflow-hidden rounded-full bg-[#edf0ee]">
                <div
                  className={`h-full rounded-full ${priorityColors[priority]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="mt-2 text-[9px] text-[#8b958f]">
                {pct}% of all tickets
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
