import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import socket from "../../api/socket";

import TicketOverview from "../../components/admin_ui/ticket_detail/TicketOverview";
import TicketConversation from "../../components/admin_ui/ticket_detail/TicketConversation";
import InternalNotes from "../../components/admin_ui/ticket_detail/InternalNotes";
import TicketControls from "../../components/admin_ui/ticket_detail/TicketControls";

export default function AdminTicketDetail() {
  const { ticketId } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [messageText, setMessageText] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);
  const [messageError, setMessageError] = useState("");

  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState("");

  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const fetchTicket = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/admin/tickets/${ticketId}`);
      const data = response.data.ticket ?? response.data;

      setTicket(data);
      setStatus(data.status);
      setPriority(data.priority);
    } catch (err) {
      console.error("Failed to fetch ticket:", err);
      setError(err.response?.data?.message || "Failed to load ticket details.");
    } finally {
      setLoading(false);
    }
  }, [ticketId]);

  useEffect(() => {
    fetchTicket();
  }, [fetchTicket]);

  useEffect(() => {
    if (!ticketId) return;

    socket.emit("joinTicket", ticketId);

    const handleTicketUpdate = () => {
      fetchTicket();
    };

    const handleNewMessage = () => {
      fetchTicket();
    };

    const handleNewNote = () => {
      fetchTicket();
    };

    socket.on("ticketUpdated", handleTicketUpdate);
    socket.on("newMessage", handleNewMessage);
    socket.on("newNote", handleNewNote);

    return () => {
      socket.off("ticketUpdated", handleTicketUpdate);
      socket.off("newMessage", handleNewMessage);
      socket.off("newNote", handleNewNote);
    };
  }, [ticketId, fetchTicket]);

  const handleSendMessage = async (event) => {
    event.preventDefault();

    if (!messageText.trim() || !ticket) return;

    try {
      setSendingMessage(true);
      setMessageError("");

      await api.post(`/admin/tickets/${ticket.ticketId}/messages`, {
        content: messageText.trim(),
      });

      setMessageText("");
      await fetchTicket();
    } catch (err) {
      console.error("Failed to send message:", err);
      setMessageError(err.response?.data?.message || "Failed to send reply.");
    } finally {
      setSendingMessage(false);
    }
  };

  const handleAddNote = async (event) => {
    event.preventDefault();

    if (!noteText.trim() || !ticket) return;

    try {
      setSavingNote(true);
      setNoteError("");

      await api.post(`/admin/tickets/${ticket.ticketId}/notes`, {
        content: noteText.trim(),
      });

      setNoteText("");
      await fetchTicket();
    } catch (err) {
      console.error("Failed to add note:", err);
      setNoteError(
        err.response?.data?.message || "Failed to add internal note.",
      );
    } finally {
      setSavingNote(false);
    }
  };

  const handleUpdateTicket = async (event) => {
    event.preventDefault();

    if (!ticket) return;

    try {
      setUpdating(true);
      setUpdateError("");

      await api.patch(`/admin/tickets/${ticket.ticketId}`, {
        status,
        priority,
      });

      await fetchTicket();
    } catch (err) {
      console.error("Failed to update ticket:", err);
      setUpdateError(err.response?.data?.message || "Failed to update ticket.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-gray-500">
        Loading ticket...
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="p-6">
        <p className="text-sm text-red-600">{error || "Ticket not found."}</p>

        <button
          onClick={fetchTicket}
          className="mt-4 rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
        >
          Retry
        </button>
      </div>
    );
  }

  const isClosed = ["RESOLVED", "CLOSED"].includes(ticket.status);

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <TicketOverview
        ticket={ticket}
        onBack={() => navigate("/admin/tickets")}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <TicketConversation
            ticket={ticket}
            messageText={messageText}
            setMessageText={setMessageText}
            sendingMessage={sendingMessage}
            messageError={messageError}
            onSendMessage={handleSendMessage}
            isClosed={isClosed}
          />

          <InternalNotes
            ticket={ticket}
            noteText={noteText}
            setNoteText={setNoteText}
            savingNote={savingNote}
            noteError={noteError}
            onAddNote={handleAddNote}
          />
        </div>

        <TicketControls
          status={status}
          setStatus={setStatus}
          priority={priority}
          setPriority={setPriority}
          updating={updating}
          updateError={updateError}
          onUpdateTicket={handleUpdateTicket}
        />
      </div>
    </div>
  );
}
