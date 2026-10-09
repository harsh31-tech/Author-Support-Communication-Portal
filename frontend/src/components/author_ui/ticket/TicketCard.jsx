import { ChevronRight, Ticket } from "lucide-react";
import StatusBadge from "./StatusBadge";
const  TicketCard = ({ ticket, onClick })=> {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 border-b border-[#ebefec] px-4 py-4 text-left last:border-0 hover:bg-[#fafcfb] sm:px-5"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-canvas text-muted">
        <Ticket size={16} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <strong className="truncate text-xs">
            {ticket.subject}
          </strong>

          <StatusBadge status={ticket.status} />
        </div>

        <div className="mt-1.5 flex flex-wrap gap-x-2 text-[10px] text-muted">
          <span>{ticket.ticketId}</span>
          <span>·</span>
          <span>
            {ticket.book
              ? ticket.book.title
              : "General / Account Level"}
          </span>
          <span>·</span>
          <span>{ticket.priority}</span>
        </div>
      </div>

      <ChevronRight size={17} className="shrink-0 text-muted" />
    </button>
  );
}

export default TicketCard
