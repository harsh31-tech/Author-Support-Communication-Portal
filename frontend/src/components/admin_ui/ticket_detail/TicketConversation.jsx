import { MessageSquare, Send } from "lucide-react";

export default function TicketConversation({
  ticket,
  messageText,
  setMessageText,
  sendingMessage,
  messageError,
  onSendMessage,
  isClosed,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
        <MessageSquare size={18} />
        Conversation
      </h2>

      <div className="space-y-4">
        {ticket.messages?.length ? (
          ticket.messages.map((message) => (
            <div
              key={message.id || message.messageId}
              className="rounded-lg bg-gray-50 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-gray-900">
                  {message.sender?.name ||
                    message.senderName ||
                    message.author?.name ||
                    "User"}
                </span>

                <span className="text-xs text-gray-500">
                  {message.createdAt
                    ? new Date(message.createdAt).toLocaleString()
                    : ""}
                </span>
              </div>

              <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                {message.content || message.message}
              </p>
            </div>
          ))
        ) : (
          <p className="py-4 text-sm text-gray-500">No messages yet.</p>
        )}
      </div>

      {messageError && (
        <p className="mt-4 text-sm text-red-600">{messageError}</p>
      )}

      {isClosed ? (
        <p className="mt-5 rounded-lg bg-gray-50 p-3 text-sm text-gray-500">
          This ticket is closed or resolved. Reopen it to send a reply.
        </p>
      ) : (
        <form onSubmit={onSendMessage} className="mt-5">
          <textarea
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
            placeholder="Write a reply..."
            rows={3}
            required
            className="w-full resize-y rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-gray-400"
          />

          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={sendingMessage || !messageText.trim()}
              className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={15} />
              {sendingMessage ? "Sending..." : "Send reply"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
