import {
  ArrowLeft,
  BookOpen,
  Clock3,
  Ticket as TicketIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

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

function PriorityBadge({ priority }) {
  const styles = {
    CRITICAL: "bg-red-50 text-red-600",
    HIGH: "bg-orange-50 text-orange-600",
    MEDIUM: "bg-yellow-50 text-yellow-700",
    LOW: "bg-green-50 text-green-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[priority] || "bg-[#f1f1f1] text-muted"
      }`}
    >
      {priority.charAt(0) + priority.slice(1).toLowerCase()}
    </span>
  );
}

export default function TicketDetail() {
  const { ticketId } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await api.get(`/author/tickets/${ticketId}`);

        console.log("TICKET DETAIL:", response.data);

        setTicket(response.data.ticket);
      } catch (error) {
        console.error("TICKET DETAIL ERROR:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load ticket"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [ticketId]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-canvas">
        <p className="text-sm text-muted">Loading ticket...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-canvas px-5">
        <div className="text-center">
          <p className="text-sm font-semibold text-red-600">
            {error}
          </p>

          <button
            onClick={() => navigate("/author/tickets")}
            className="mt-4 rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white"
          >
            Back to My Tickets
          </button>
        </div>
      </div>
    );
  }

  if (!ticket) {
    return null;
  }

  return (
    <div className="min-h-screen bg-canvas">
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        {/* Back */}
        <button
          onClick={() => navigate("/author/tickets")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-muted hover:text-black"
        >
          <ArrowLeft size={17} />
          Back to My Tickets
        </button>

        {/* Header */}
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

          {/* Ticket information */}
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

              <p className="mt-2 text-sm font-semibold">
                {ticket.category
                  .replaceAll("_", " ")
                  .toLowerCase()
                  .replace(/\b\w/g, (char) => char.toUpperCase())}
              </p>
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

        {/* Original Query */}
        <section className="mt-5 rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)] sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">
              Original Query
            </h2>

            <span className="flex items-center gap-1 text-[10px] text-muted">
              <Clock3 size={12} />

              {new Date(ticket.createdAt).toLocaleString("en-IN")}
            </span>
          </div>

          <div className="mt-4 rounded-lg bg-[#f7f9f7] p-4">
            <p className="whitespace-pre-wrap text-sm leading-6 text-[#46514b]">
              {ticket.description}
            </p>
          </div>
        </section>

        {/* Responses */}
        <section className="mt-5 rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)] sm:p-6">
          <h2 className="text-sm font-bold">
            Responses from BookLeaf
          </h2>

          {ticket.messages?.length > 0 ? (
            <div className="mt-5 space-y-4">
              {ticket.messages.map((message) => (
                <div
                  key={message.id}
                  className={`rounded-lg border p-4 ${
                    message.isAdmin
                      ? "border-[#dfe9e1] bg-[#f7faf7]"
                      : "border-[#ebefec] bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold">
                      {message.isAdmin
                        ? "BookLeaf Support"
                        : "You"}
                    </p>

                    <span className="text-[10px] text-muted">
                      {new Date(
                        message.createdAt
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#46514b]">
                    {message.message}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-lg bg-[#f7f9f7] px-4 py-8 text-center">
              <p className="text-sm font-semibold">
                No responses yet
              </p>

              <p className="mt-1 text-xs text-muted">
                The BookLeaf team will respond to your ticket here.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}