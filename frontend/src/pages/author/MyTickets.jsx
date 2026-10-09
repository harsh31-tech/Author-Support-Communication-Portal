
import {  Ticket } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TicketCard from "../../components/author_ui/ticket/TicketCard";
import api from "../../api/axios";
import socket from "../../api/socket";

export default function MyTickets() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTickets = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
      }

      setError("");

      const response = await api.get("/author/tickets");
      setTickets(response.data.tickets ?? []);
    } catch (error) {
      console.error("TICKETS ERROR:", error);

      setError(
        error.response?.data?.message || "Failed to load tickets"
      );
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, []);

  // Initial fetch.
  useEffect(() => {
    fetchTickets(true);
  }, [fetchTickets]);

  // Keep the list synchronized with server-side ticket changes.
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      return;
    }

    const handleTicketChange = () => {
      fetchTickets();
    };

    socket.on("ticket:created", handleTicketChange);
    socket.on("ticket:updated", handleTicketChange);
    socket.on("ticket:message", handleTicketChange);

    socket.connect();

    return () => {
      socket.off("ticket:created", handleTicketChange);
      socket.off("ticket:updated", handleTicketChange);
      socket.off("ticket:message", handleTicketChange);
    };
  }, [fetchTickets]);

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
                onClick={() =>
                  navigate(`/author/tickets/${ticket.ticketId}`)
                }
              />
            ))
          ) : (
            <div className="py-14 text-center">
              <Ticket size={24} className="mx-auto text-muted" />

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