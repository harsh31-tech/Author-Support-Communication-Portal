import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Sparkles, Send } from "lucide-react";
import api from "../../api/axios";
import socket from "../../api/socket";

import TicketOverview from "../../components/admin_ui/ticket_detail/TicketOverview";
import TicketConversation from "../../components/admin_ui/ticket_detail/TicketConversation";
import InternalNotes from "../../components/admin_ui/ticket_detail/InternalNotes";
import TicketControls from "../../components/admin_ui/ticket_detail/TicketControls";

const CATEGORIES = [
  { value: "ROYALTY_PAYMENTS", label: "Royalty & Payments" },
  { value: "ISBN_METADATA", label: "ISBN & Metadata Issues" },
  { value: "PRINTING_QUALITY", label: "Printing & Quality" },
  { value: "DISTRIBUTION_AVAILABILITY", label: "Distribution & Availability" },
  { value: "BOOK_STATUS_PRODUCTION", label: "Book Status & Production" },
  { value: "GENERAL_INQUIRY", label: "General Inquiry" },
];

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
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const [draft, setDraft] = useState("");
  const [generatingDraft, setGeneratingDraft] = useState(false);
  const [draftError, setDraftError] = useState("");

  const fetchTicket = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/admin/tickets/${ticketId}`);
      const data = response.data.ticket ?? response.data;

      setTicket(data);
      setStatus(data.status);
      setCategory(data.category);
      setPriority(data.priority);
      setDraft(data.aiResponseDraft || "");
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

    const handleTicketUpdate = () => fetchTicket();
    const handleNewMessage = () => fetchTicket();
    const handleNewNote = () => fetchTicket();

    socket.on("ticket:updated", handleTicketUpdate);
    socket.on("ticketUpdated", handleTicketUpdate);
    socket.on("newMessage", handleNewMessage);
    socket.on("newNote", handleNewNote);

    return () => {
      socket.off("ticket:updated", handleTicketUpdate);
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
        category,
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

  const handleGenerateDraft = async () => {
    if (!ticket) return;

    try {
      setGeneratingDraft(true);
      setDraftError("");

      const response = await api.post(
        `/admin/tickets/${ticket.ticketId}/ai-draft`,
      );

      setDraft(response.data.draft || "");
      await fetchTicket();
    } catch (err) {
      console.error("Failed to generate AI draft:", err);
      setDraftError(
        err.response?.data?.message || "Failed to generate AI response draft.",
      );
    } finally {
      setGeneratingDraft(false);
    }
  };

  const handleUseDraft = () => {
    if (!draft.trim()) return;

    setMessageText(draft);
    document.getElementById("ticket-reply")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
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
          <section className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-gray-900">
                  AI Response Assistant
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Generate a draft, review it, and decide whether to send it.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGenerateDraft}
                disabled={generatingDraft}
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles size={16} />
                {generatingDraft ? "Generating..." : "Generate AI Draft"}
              </button>
            </div>

            {draftError && (
              <p className="mb-3 text-sm text-red-600">{draftError}</p>
            )}

            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={6}
              placeholder="Generate an AI draft or write a response here..."
              className="w-full rounded-lg border border-gray-200 p-3 text-sm text-gray-800 outline-none focus:border-gray-400"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-gray-500">
                Review facts and commitments before sending. Editing here does
                not automatically save the draft.
              </p>

              <button
                type="button"
                onClick={handleUseDraft}
                disabled={!draft.trim() || isClosed}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={15} />
                Use in Reply
              </button>
            </div>
          </section>

          <div id="ticket-reply">
            <TicketConversation
              ticket={ticket}
              messageText={messageText}
              setMessageText={setMessageText}
              sendingMessage={sendingMessage}
              messageError={messageError}
              onSendMessage={handleSendMessage}
              isClosed={isClosed}
            />
          </div>

          <InternalNotes
            ticket={ticket}
            noteText={noteText}
            setNoteText={setNoteText}
            savingNote={savingNote}
            noteError={noteError}
            onAddNote={handleAddNote}
          />
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-1 font-semibold text-gray-900">
              Ticket Classification
            </h2>
            <p className="mb-4 text-sm text-gray-500">
              Review AI suggestions and adjust the final classification.
            </p>

            <div className="mb-4 rounded-lg bg-gray-50 p-3 text-sm">
              <p className="text-gray-500">Original AI category</p>
              <p className="mt-1 font-medium text-gray-900">
                {CATEGORIES.find(
                  (item) => item.value === ticket.aiSuggestedCategory,
                )?.label || "Not available"}
              </p>

              <p className="mt-3 text-gray-500">Original AI priority</p>
              <p className="mt-1 font-medium text-gray-900">
                {ticket.aiSuggestedPriority || "Not available"}
              </p>
            </div>

            <form onSubmit={handleUpdateTicket} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
                >
                  {CATEGORIES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(event) => setPriority(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
                >
                  {["CRITICAL", "HIGH", "MEDIUM", "LOW"].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
                >
                  {["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].map((item) => (
                    <option key={item} value={item}>
                      {item.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </div>

              {updateError && (
                <p className="text-sm text-red-600">{updateError}</p>
              )}

              <button
                type="submit"
                disabled={updating}
                className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-60"
              >
                {updating ? "Saving..." : "Save Ticket Changes"}
              </button>
            </form>
          </section>

          <TicketControls
            ticket={ticket}
            status={status}
            setStatus={setStatus}
            category={category}
            setCategory={setCategory}
            priority={priority}
            setPriority={setPriority}
            updating={updating}
            updateError={updateError}
            onUpdateTicket={handleUpdateTicket}
          />
        </div>
      </div>
    </div>
  );
}
