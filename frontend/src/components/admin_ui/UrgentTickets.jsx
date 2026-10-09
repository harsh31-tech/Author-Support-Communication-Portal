import { ArrowRight, Check } from "lucide-react";
import { Badge } from "./DashboardMetric";

function formatLabel(value = "") {
  return value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatAge(date) {
  const elapsed = Math.max(0, Date.now() - new Date(date).getTime());

  if (Number.isNaN(elapsed)) {
    return "Unknown";
  }

  const hours = Math.floor(elapsed / 3600000);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days}d ${hours % 24}h`;
  }

  if (hours > 0) {
    return `${hours}h ${Math.floor((elapsed % 3600000) / 60000)}m`;
  }

  return `${Math.floor(elapsed / 60000)}m`;
}

export default function UrgentTickets({ tickets = [], onOpenQueue }) {
  return (
    <section className="overflow-hidden rounded-[10px] border border-[#dfe5e1] bg-white shadow-sm">
      {" "}
      <div className="flex items-center justify-between gap-3 px-5 pb-[15px] pt-[18px]">
        {" "}
        <div>
          {" "}
          <h2 className="text-sm font-semibold">Urgent tickets </h2>
          <p className="mt-1 text-[11px] text-[#66716b]">
            Oldest unresolved high-priority tickets
          </p>
        </div>
        <button
          onClick={onOpenQueue}
          className="flex flex-none items-center gap-1 border-0 bg-transparent text-[11px] font-bold text-[#2d6a4f]"
        >
          View queue <ArrowRight size={14} />
        </button>
      </div>
      <div className="border-t border-[#ebefec]">
        {tickets.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <Check className="mx-auto mb-2 text-[#2d6a4f]" size={24} />

            <p className="text-sm font-semibold">No urgent tickets</p>

            <p className="mt-1 text-xs text-[#66716b]">
              No unresolved critical or high-priority tickets were found.
            </p>
          </div>
        ) : (
          tickets.map((ticket) => (
            <button
              key={ticket.id}
              onClick={onOpenQueue}
              className="group flex w-full items-center gap-3 border-0 border-b border-[#ebefec] bg-white px-5 py-4 text-left last:border-0 hover:bg-[#fafcfb]"
            >
              <span
                className={`-ml-5 h-[58px] w-[3px] self-stretch ${
                  ticket.priority === "CRITICAL"
                    ? "bg-[#ad3636]"
                    : "bg-[#d69a32]"
                }`}
              />

              <span className="min-w-0 flex-1">
                <small className="text-[9px] text-[#2d6a4f]">
                  {ticket.ticketId} · {ticket.author?.name || "Unknown author"}
                </small>

                <strong className="mt-1 block text-[13px]">
                  {ticket.subject}
                </strong>

                <span className="mt-1 block text-[10px] text-[#66716b]">
                  {ticket.book?.title || "No book linked"}
                </span>
              </span>

              <Badge
                tone={ticket.priority === "CRITICAL" ? "critical" : "high"}
              >
                {formatLabel(ticket.priority)}
              </Badge>

              <span className="hidden min-w-[60px] text-right text-[10px] text-[#66716b] sm:block">
                <b className="block text-[#18211c]">
                  {formatAge(ticket.createdAt)}
                </b>
                Waiting
              </span>

              <ArrowRight
                size={17}
                className="text-[#18211c] transition-transform group-hover:translate-x-0.5"
              />
            </button>
          ))
        )}
      </div>
    </section>
  );
}
