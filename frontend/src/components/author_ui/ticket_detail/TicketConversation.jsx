
function TicketConversation({
  ticket,
  messageText,
  setMessageText,
  sending,
  sendError,
  onSendMessage,
}) {
  const isClosed = ["RESOLVED", "CLOSED"].includes(ticket.status);

  return (
    <section className="mt-5 rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)] sm:p-6">
      <h2 className="text-sm font-bold">Responses from BookLeaf</h2>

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
                  {message.isAdmin ? "BookLeaf Support" : "You"}
                </p>

                <span className="text-[10px] text-muted">
                  {new Date(message.createdAt).toLocaleString("en-IN")}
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
          <p className="text-sm font-semibold">No responses yet</p>
          <p className="mt-1 text-xs text-muted">
            The BookLeaf team will respond to your ticket here.
          </p>
        </div>
      )}

      <form
        onSubmit={onSendMessage}
        className="mt-6 border-t border-[#ebefec] pt-5"
      >
        <label
          htmlFor="ticket-message"
          className="mb-2 block text-sm font-semibold"
        >
          Send a message
        </label>

        <textarea
          id="ticket-message"
          value={messageText}
          onChange={(event) => setMessageText(event.target.value)}
          placeholder="Write your reply to BookLeaf Support..."
          rows={4}
          maxLength={5000}
          disabled={sending || isClosed}
          className="w-full resize-y rounded-lg border border-line bg-white p-3 text-sm outline-none focus:border-[#789b80] disabled:cursor-not-allowed disabled:bg-[#f7f9f7]"
        />

        {sendError && (
          <p className="mt-2 text-sm text-red-600">{sendError}</p>
        )}

        {isClosed ? (
          <p className="mt-2 text-xs text-muted">
            This ticket is closed for replies.
          </p>
        ) : (
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={sending || !messageText.trim()}
              className="rounded-lg bg-[#17201b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send message"}
            </button>
          </div>
        )}
      </form>
    </section>
  );
}

export default TicketConversation;