import { ChevronRight, Ticket } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

function StatusBadge({ status }) {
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

function TicketCard({ ticket, onClick }) {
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
            {ticket.book ? ticket.book.title : "General / Account Level"}
          </span>

          <span>·</span>

          <span>{ticket.priority}</span>
        </div>
      </div>

      <ChevronRight size={17} className="shrink-0 text-muted" />
    </button>
  );
}

export default function MyTickets() {
    const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await api.get("/author/tickets");

        console.log("AUTHOR TICKETS:", response.data);

        setTickets(response.data.tickets);
      } catch (error) {
        console.error("TICKETS ERROR:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load tickets"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading tickets...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <main className="mx-auto max-w-[1200px] px-4 pb-16 pt-7 sm:px-6 lg:px-9">
        <section className="mb-7">
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[1.3px] text-leaf">
            <Ticket size={13} />
            SUPPORT
          </div>

          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-display text-[25px] font-medium tracking-[-.7px] sm:text-[27px]">
                My Tickets
              </h1>

              <p className="mt-1.5 text-sm text-muted">
                Track your support requests and responses.
              </p>
            </div>

            <span className="text-[11px] text-muted">
              {tickets.length}{" "}
              {tickets.length === 1 ? "ticket" : "tickets"}
            </span>
          </div>
        </section>

        <section className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
          {tickets.length > 0 ? (
            tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onClick={() => {
                  navigate(`/author/tickets/${ticket.ticketId}`)
                }}
              />
            ))
          ) : (
            <div className="py-14 text-center">
              <Ticket
                size={24}
                className="mx-auto text-muted"
              />

              <p className="mt-3 text-sm font-semibold">
                No tickets yet
              </p>

              <p className="mt-1 text-[11px] text-muted">
                Your support requests will appear here.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}