
import { BookOpen, Ticket as TicketIcon } from "lucide-react";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

function TicketOverview({ ticket }) {
  const category = ticket.category
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <section className="rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)] sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <TicketIcon size={15} />
            {ticket.ticketId}
          </div>

          <h1 className="mt-2 text-xl font-bold text-[#17201b]">
            {ticket.subject}
          </h1>
        </div>

        <StatusBadge status={ticket.status} />
      </div>

      <div className="mt-6 grid gap-4 border-t border-[#ebefec] pt-5 sm:grid-cols-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
            Priority
          </p>
          <div className="mt-2">
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
            Category
          </p>
          <p className="mt-2 text-sm font-semibold">{category}</p>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
            Related Book
          </p>
          <div className="mt-2 flex items-center gap-2 text-sm font-semibold">
            <BookOpen size={15} className="text-muted" />
            {ticket.book
              ? ticket.book.title
              : "General / Account Level"}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TicketOverview;