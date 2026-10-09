
import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../../api/axios";
import socket from "../../api/socket";

import TicketOverview from "../../components/author_ui/ticket_detail/TicketOverview";
import OriginalQuery from "../../components/author_ui/ticket_detail/OriginalQuery";
import TicketConversation from "../../components/author_ui/ticket_detail/TicketConversation";

export default function TicketDetail() {
  const { ticketId } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const fetchTicket = useCallback(
    async (showLoading = false) => {
      try {
        if (showLoading) setLoading(true);

        setError("");

        const response = await api.get(`/author/tickets/${ticketId}`);
        setTicket(response.data.ticket);
      } catch (error) {
        console.error("TICKET DETAIL ERROR:", error);
        setError(
          error.response?.data?.message || "Failed to load ticket",
        );
      } finally {
        if (showLoading) setLoading(false);
      }
    },
    [ticketId],
  );

  useEffect(() => {
    fetchTicket(true);
  }, [fetchTicket]);

  useEffect(() => {
    if (!ticket?.id || !localStorage.getItem("token")) return;

    const joinTicket = () => {
      socket.emit("ticket:join", ticket.id, (result) => {
        if (!result?.ok) {
          console.error("Unable to join ticket room:", result?.message);
        }
      });
    };

    const handleTicketChange = (updatedTicket) => {
      const eventTicketId = updatedTicket?.id ?? updatedTicket?.ticketId;

      if (
        eventTicketId &&
        eventTicketId !== ticket.id &&
        eventTicketId !== ticket.ticketId
      ) {
        return;
      }

      fetchTicket(false);
    };

    socket.on("connect", joinTicket);
    socket.on("ticket:updated", handleTicketChange);
    socket.on("ticket:message", handleTicketChange);

    socket.connect();

    if (socket.connected) joinTicket();

    return () => {
      socket.off("connect", joinTicket);
      socket.off("ticket:updated", handleTicketChange);
      socket.off("ticket:message", handleTicketChange);
    };
  }, [ticket?.id, ticket?.ticketId, fetchTicket]);

  const handleSendMessage = async (event) => {
    event.preventDefault();

    const message = messageText.trim();
    if (!message || sending) return;

    try {
      setSending(true);
      setSendError("");

      const response = await api.post(
        `/author/tickets/${ticket.ticketId}/messages`,
        { message },
      );

      const savedMessage = response.data.ticketMessage;

      setTicket((current) => {
        if (!current) return current;

        const exists = current.messages?.some(
          (item) => item.id === savedMessage.id,
        );

        if (exists) return current;

        return {
          ...current,
          messages: [...(current.messages ?? []), savedMessage],
        };
      });

      setMessageText("");
    } catch (error) {
      console.error("SEND MESSAGE ERROR:", error);

      setSendError(
        error.response?.data?.message ||
          "Failed to send message. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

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
          <p className="text-sm font-semibold text-red-600">{error}</p>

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

  if (!ticket) return null;

  return (
    <div className="min-h-screen bg-canvas">
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        <button
          onClick={() => navigate("/author/tickets")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-muted hover:text-black"
        >
          <ArrowLeft size={17} />
          Back to My Tickets
        </button>

        <TicketOverview ticket={ticket} />

        <OriginalQuery ticket={ticket} />

        <TicketConversation
          ticket={ticket}
          messageText={messageText}
          setMessageText={setMessageText}
          sending={sending}
          sendError={sendError}
          onSendMessage={handleSendMessage}
        />
      </main>
    </div>
  );
}