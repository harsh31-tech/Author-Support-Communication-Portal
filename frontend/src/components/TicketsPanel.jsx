import PanelHeader from "./author_ui/PanelHeader";
import { ChevronRight, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
const TicketsPanel = ({ tickets }) => {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader
        title="Recent support tickets"
        subtitle="Updates from the BookLeaf team"
      />

      {tickets.length > 0 ? (
        tickets.slice(0, 3).map((ticket) => (
          <button
            key={ticket.id}
            onClick={() => navigate(`/author/tickets/${ticket.ticketId}`)}
            className="flex w-full items-center gap-3 border-t border-[#ebefec] px-3 py-3 text-left hover:bg-[#fafcfb] sm:px-5"
          >
            <span className="grid h-[31px] w-[31px] shrink-0 place-items-center rounded-lg bg-canvas text-muted">
              <Ticket size={15} />
            </span>

            <span className="flex min-w-0 flex-1 flex-col">
              <strong className="truncate text-xs">{ticket.subject}</strong>

              <small className="mt-1 text-[10px] text-muted">
                {ticket.ticketId}
                {" · "}
                {ticket.book ? ticket.book.title : "General / Account Level"}
              </small>
            </span>

            <span
              className={`hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:block ${
                ticket.status === "OPEN"
                  ? "bg-blue-soft text-blue"
                  : ticket.status === "IN_PROGRESS"
                    ? "bg-[#f1edfa] text-[#6b568a]"
                    : ticket.status === "RESOLVED"
                      ? "bg-leaf-soft text-leaf"
                      : "bg-[#f1f1f1] text-muted"
              }`}
            >
              {ticket.status === "IN_PROGRESS"
                ? "In Progress"
                : ticket.status.charAt(0) +
                  ticket.status.slice(1).toLowerCase()}
            </span>

            <ChevronRight size={17} />
          </button>
        ))
      ) : (
        <div className="border-t border-[#ebefec] px-5 py-10 text-center">
          <Ticket size={20} className="mx-auto text-muted" />

          <p className="mt-2 text-xs font-semibold">No support tickets yet</p>

          <p className="mt-1 text-[10px] text-muted">
            Your support requests will appear here.
          </p>
        </div>
      )}
    </section>
  );
};

export default TicketsPanel;
