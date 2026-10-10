
const CATEGORIES = [
  { value: "ROYALTY_PAYMENTS", label: "Royalty & Payments" },
  { value: "ISBN_METADATA", label: "ISBN & Metadata Issues" },
  { value: "PRINTING_QUALITY", label: "Printing & Quality" },
  { value: "DISTRIBUTION_AVAILABILITY", label: "Distribution & Availability" },
  { value: "BOOK_STATUS_PRODUCTION", label: "Book Status & Production" },
  { value: "GENERAL_INQUIRY", label: "General Inquiry" },
];

export default function TicketControls({
  status,
  setStatus,
  category,
  setCategory,
  priority,
  setPriority,
  ticket,
  updating,
  updateError,
  onUpdateTicket,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-5 font-semibold text-gray-900">
        Admin controls
      </h2>

      {ticket && (
        <div className="mb-5 rounded-lg bg-gray-50 p-3 text-sm">
          <p className="text-gray-500">AI-suggested category</p>
          <p className="mt-1 font-medium text-gray-900">
            {CATEGORIES.find(
              (item) => item.value === ticket.aiSuggestedCategory,
            )?.label || "Not available"}
          </p>

          <p className="mt-3 text-gray-500">AI-suggested priority</p>
          <p className="mt-1 font-medium text-gray-900">
            {ticket.aiSuggestedPriority || "Not available"}
          </p>
        </div>
      )}

      <form onSubmit={onUpdateTicket} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Category
          </label>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-gray-400"
          >
            {CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Priority
          </label>

          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            required
            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-gray-400"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Status
          </label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            required
            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-gray-400"
          >
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>

        {updateError && (
          <p className="text-sm text-red-600">{updateError}</p>
        )}

        <button
          type="submit"
          disabled={updating}
          className="w-full rounded-lg bg-black px-4 py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {updating ? "Saving..." : "Save changes"}
        </button>
      </form>
    </section>
  );
}